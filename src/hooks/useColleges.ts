import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useToast } from './use-toast';
import type { Database } from '@/integrations/supabase/types';

type CollegeInfo = Database['public']['Tables']['College Info']['Row'];
type ApplicationDeadline = Database['public']['Tables']['Application Deadline']['Row'];
type UserCollegeList = Database['public']['Tables']['user_college_lists']['Row'];

export interface CollegeWithDeadlines extends CollegeInfo {
  deadlines?: ApplicationDeadline | null;
  isInUserList?: boolean;
}

export function useColleges() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [colleges, setColleges] = useState<CollegeWithDeadlines[]>([]);
  const [userColleges, setUserColleges] = useState<CollegeWithDeadlines[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchColleges();
    if (user) {
      fetchUserColleges();
    }
  }, [user]);

  const fetchColleges = async () => {
    try {
      // Fetch all colleges first
      const { data: collegesData, error: collegesError } = await supabase
        .from('College Info')
        .select('*');

      if (collegesError) throw collegesError;

      // Fetch all deadlines
      const { data: deadlinesData, error: deadlinesError } = await supabase
        .from('Application Deadline')
        .select('*');

      if (deadlinesError) throw deadlinesError;

      // Create a map of deadlines by college_uid
      const deadlinesMap = new Map();
      deadlinesData?.forEach(deadline => {
        if (deadline.college_uid) {
          deadlinesMap.set(deadline.college_uid, deadline);
        }
      });

      // If user is logged in, also check which colleges are in their list
      let userCollegeIds = new Set();
      if (user) {
        const { data: userListData } = await supabase
          .from('user_college_lists')
          .select('college_uid')
          .eq('user_id', user.id);

        userCollegeIds = new Set(userListData?.map(item => item.college_uid) || []);
      }

      const enrichedColleges = collegesData?.map(college => ({
        ...college,
        deadlines: deadlinesMap.get(college.College_UID) || null,
        isInUserList: user ? userCollegeIds.has(college.College_UID) : false
      })) || [];

      setColleges(enrichedColleges);
    } catch (error: any) {
      toast({
        title: "Error fetching colleges",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchUserColleges = async () => {
    if (!user) return;

    try {
      // Get user's college list with basic info
      const { data: userListData, error: listError } = await supabase
        .from('user_college_lists')
        .select('college_uid, added_at')
        .eq('user_id', user.id);

      if (listError) throw listError;

      if (!userListData || userListData.length === 0) {
        setUserColleges([]);
        return;
      }

      // Get college details for user's colleges
      const collegeUids = userListData.map(item => item.college_uid);
      
      const { data: collegesData, error: collegesError } = await supabase
        .from('College Info')
        .select('*')
        .in('College_UID', collegeUids);

      if (collegesError) throw collegesError;

      // Get deadlines for these colleges
      const { data: deadlinesData, error: deadlinesError } = await supabase
        .from('Application Deadline')
        .select('*')
        .in('college_uid', collegeUids);

      if (deadlinesError) throw deadlinesError;

      // Create maps for easier lookup
      const deadlinesMap = new Map();
      deadlinesData?.forEach(deadline => {
        if (deadline.college_uid) {
          deadlinesMap.set(deadline.college_uid, deadline);
        }
      });

      const addedAtMap = new Map();
      userListData.forEach(item => {
        addedAtMap.set(item.college_uid, item.added_at);
      });

      const userCollegesData = collegesData?.map(college => ({
        ...college,
        deadlines: deadlinesMap.get(college.College_UID) || null,
        isInUserList: true,
        added_at: addedAtMap.get(college.College_UID)
      })) || [];

      setUserColleges(userCollegesData);
    } catch (error: any) {
      toast({
        title: "Error fetching your colleges",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const addToUserList = async (collegeUid: string) => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to add colleges to your list.",
        variant: "destructive",
      });
      return { error: new Error('No user logged in') };
    }

    try {
      const { error } = await supabase
        .from('user_college_lists')
        .insert({
          user_id: user.id,
          college_uid: collegeUid
        });

      if (error) throw error;

      toast({
        title: "College added",
        description: "College has been added to your list!",
      });

      // Refresh data
      await Promise.all([fetchColleges(), fetchUserColleges()]);

      return { error: null };
    } catch (error: any) {
      toast({
        title: "Error adding college",
        description: error.message,
        variant: "destructive",
      });
      return { error };
    }
  };

  const removeFromUserList = async (collegeUid: string) => {
    if (!user) return { error: new Error('No user logged in') };

    try {
      const { error } = await supabase
        .from('user_college_lists')
        .delete()
        .eq('user_id', user.id)
        .eq('college_uid', collegeUid);

      if (error) throw error;

      toast({
        title: "College removed",
        description: "College has been removed from your list.",
      });

      // Refresh data
      await Promise.all([fetchColleges(), fetchUserColleges()]);

      return { error: null };
    } catch (error: any) {
      toast({
        title: "Error removing college",
        description: error.message,
        variant: "destructive",
      });
      return { error };
    }
  };

  const searchColleges = (query: string) => {
    if (!query.trim()) return colleges;

    return colleges.filter(college =>
      college.学校名称?.toLowerCase().includes(query.toLowerCase()) ||
      college.英文名?.toLowerCase().includes(query.toLowerCase()) ||
      college.所在州?.toLowerCase().includes(query.toLowerCase())
    );
  };

  return {
    colleges,
    userColleges,
    loading,
    addToUserList,
    removeFromUserList,
    searchColleges,
    refetch: () => Promise.all([fetchColleges(), fetchUserColleges()]),
  };
}