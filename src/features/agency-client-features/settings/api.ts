import {apiClient} from '@/services/https';
import type {
    CompanyProfile, 
    Roles,
    TeamMember,
} from './type';


/**
 * Fetch the list of roles from the API.
 * @returns A promise that resolves to an array of Roles objects.
 */
export const getRoles = async (): Promise<Roles[]> => {
    try {
        const response = await apiClient.get('/roles');
        return response.data as Roles[];
    } catch (error) {
        console.error('Error fetching roles:', error);
        throw error;
    }
}


/**
 * Fetch the company profile for a given ID.
 * @param id - The ID of the company profile to fetch.
 * @returns A promise that resolves to the CompanyProfile object.
 * @throws An error if the fetch operation fails.
 */
export const getCompanyProfile = async (id: string): Promise<CompanyProfile> => {
    try {
        const response = await apiClient.get(`/clients/${id}`);
        return response.data as CompanyProfile;
    } catch (error) {
        console.error('Error fetching company profile:', error);
        throw error;
    }
};

/**
 * Update the company profile with the provided data.
 * @param id - The ID of the company profile to update.
 * @param data - An object containing the fields to update in the company profile.
 * @returns A promise that resolves to the updated CompanyProfile object.
 * @throws An error if the update operation fails.
 */
export const updateCompanyProfile = async (id: string, data: Partial<CompanyProfile>): Promise<CompanyProfile> => {
    
    try {
        const response = await apiClient.put(`/clients/${id}`, data);
        return response.data as CompanyProfile;
    } catch (error) {
        console.error('Error updating company profile:', error);
        throw error;
    }
};

export const createInvitation = async (data: Partial<TeamMember>): Promise<void> => {
    try {
        const response = await apiClient.post('/invitations', data);
        return response.data;
    } catch (error) {
        console.error('Error creating invitation:', error);
        throw error;
    }
};

export const resendInvitation = async (id: string): Promise<void> => {
    try {        
        const response = await apiClient.post(`/invitations/${id}/resend`);
        return response.data;
    } catch (error) {
        console.error('Error resending invitation:', error);
        throw error;
    }
};

export const CancelInvitation = async (id: string): Promise<void> => {
    try {        
        const response = await apiClient.post(`/invitations/${id}/cancel`);
        return response.data;
    } catch (error) {
        console.error('Error canceling invitation:', error);
        throw error;
    }
};

export const getAllInvitations = async (): Promise<TeamMember[]> => {
    try {
        const response = await apiClient.get('/invitations');
        return response.data as TeamMember[];
    } catch (error) {
        console.error('Error fetching invitations:', error);
        throw error;
    }
};

/** * Fetch the list of team members from the API.
 * @returns A promise that resolves to an array of TeamMember objects.
 * @throws An error if the fetch operation fails.
 */
export const getTeamMembers = async (): Promise<TeamMember[]> => {
    try {
        const response = await apiClient.get('/users');
        return response.data as TeamMember[];
    } catch (error) {
        console.error('Error fetching team members:', error);
        throw error;
    }
};

/** * Activate a team member by their ID. Only tenant admins can activate team members.
 * @param id - The ID of the team member to activate.
 * @returns A promise that resolves when the team member is successfully activated.
 * @throws An error if the activation operation fails.
 */
export const ActivateTeamMember = async (id: string): Promise<void> => {
    try {        
        const response = await apiClient.post(`/users/${id}/activate`);
        return response.data;
    } catch (error) {
        console.error('Error activating team member:', error);
        throw error;
    }
};

/** 
 * Deactivate a team member by their ID. Only tenant admins can deactivate team members.
 * @param id - The ID of the team member to deactivate.
 * @returns A promise that resolves when the team member is successfully deactivated.
 * @throws An error if the deactivation operation fails.
 */

export const DeactivateTeamMember = async (id: string): Promise<void> => {
    try {        
        const response = await apiClient.post(`/users/${id}/deactivate`);
        return response.data;
    } catch (error) {
        console.error('Error deactivating team member:', error);
        throw error;
    }
};

/** * Assign roles to a team member. Only tenant admins can assign roles to team members.
 * @param id - The ID of the team member to assign roles to.
 * @param roleIds - An array of role IDs to assign to the team member.
 * @returns A promise that resolves to the updated TeamMember object.
 * @throws An error if the update operation fails.
 */
export const assignRolesToTeamMember = async (id: string, roleIds: string[]): Promise<void> => {
    try {
        const response = await apiClient.post(`/users/${id}/roles`, { roleIds });
        return response.data;
    } catch (error) {
        console.error('Error assigning roles to team member:', error);
        throw error;
    }
};

/** * Update the user profile with the provided data.
 * @param id - The ID of the user profile to update.
 * @param data - An object containing the fields to update in the user profile.
 * @returns A promise that resolves to the updated UserProfile object.
 * @throws An error if the update operation fails.
 */
export const updateUserProfile = async (id: string, data: Partial<CompanyProfile>): Promise<void> => {
    try {
        const response = await apiClient.put(`/users/${id}`, data);
        return response.data;
    } catch (error) {
        console.error('Error updating user profile:', error);
        throw error;
    }
};
