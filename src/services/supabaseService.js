import { supabase, isSupabaseConfigured } from '../lib/supabase'

/**
 * Supabase Database Service
 * Handles all database operations for Matty Design Tool
 */

export const designsService = {
  /**
   * Get all designs for the current user
   */
  getUserDesigns: async () => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured')
    }

    const { data, error } = await supabase
      .from('designs')
      .select('*')
      .order('updated_at', { ascending: false })

    if (error) throw error
    return data
  },

  /**
   * Get a single design by ID
   */
  getDesign: async (designId) => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured')
    }

    const { data, error } = await supabase
      .from('designs')
      .select('*')
      .eq('id', designId)
      .single()

    if (error) throw error
    return data
  },

  /**
   * Create a new design
   */
  createDesign: async (designData) => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured')
    }

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('User not authenticated')

    const { data, error } = await supabase
      .from('designs')
      .insert([
        {
          user_id: user.id,
          title: designData.title || 'Untitled Design',
          canvas_data: designData.canvasData || { items: [], canvasBackground: '#ffffff' },
          thumbnail: designData.thumbnail || null,
          width: designData.width || 800,
          height: designData.height || 600,
          is_public: designData.isPublic || false
        }
      ])
      .select()
      .single()

    if (error) throw error
    return data
  },

  /**
   * Update an existing design
   */
  updateDesign: async (designId, updates) => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured')
    }

    const updateData = {
      ...(updates.title && { title: updates.title }),
      ...(updates.canvasData && { canvas_data: updates.canvasData }),
      ...(updates.thumbnail && { thumbnail: updates.thumbnail }),
      ...(updates.width && { width: updates.width }),
      ...(updates.height && { height: updates.height }),
      ...(updates.isPublic !== undefined && { is_public: updates.isPublic })
    }

    const { data, error } = await supabase
      .from('designs')
      .update(updateData)
      .eq('id', designId)
      .select()
      .single()

    if (error) throw error
    return data
  },

  /**
   * Delete a design
   */
  deleteDesign: async (designId) => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured')
    }

    const { error } = await supabase
      .from('designs')
      .delete()
      .eq('id', designId)

    if (error) throw error
    return true
  },

  /**
   * Duplicate a design
   */
  duplicateDesign: async (designId) => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured')
    }

    // Get the original design
    const original = await designsService.getDesign(designId)
    
    // Create a copy with new title
    const copy = {
      title: `${original.title} (Copy)`,
      canvasData: original.canvas_data,
      thumbnail: original.thumbnail,
      width: original.width,
      height: original.height,
      isPublic: false
    }

    return await designsService.createDesign(copy)
  },

  /**
   * Get public designs (for inspiration/templates)
   */
  getPublicDesigns: async (limit = 20) => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured')
    }

    const { data, error } = await supabase
      .from('designs')
      .select('*, user_profiles(username, avatar_url)')
      .eq('is_public', true)
      .order('created_at', { ascending: false })
      .limit(limit)

    if (error) throw error
    return data
  }
}

export const userProfileService = {
  /**
   * Get user profile
   */
  getProfile: async (userId) => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured')
    }

    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', userId)
      .single()

    if (error) throw error
    return data
  },

  /**
   * Get current user profile
   */
  getCurrentProfile: async () => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured')
    }

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('User not authenticated')

    return await userProfileService.getProfile(user.id)
  },

  /**
   * Update user profile
   */
  updateProfile: async (updates) => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured')
    }

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('User not authenticated')

    const { data, error } = await supabase
      .from('user_profiles')
      .update(updates)
      .eq('id', user.id)
      .select()
      .single()

    if (error) throw error
    return data
  }
}

export const templatesService = {
  /**
   * Get all templates
   */
  getTemplates: async (category = null) => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured')
    }

    let query = supabase
      .from('design_templates')
      .select('*')
      .order('uses_count', { ascending: false })

    if (category) {
      query = query.eq('category', category)
    }

    const { data, error } = await query

    if (error) throw error
    return data
  },

  /**
   * Get featured templates
   */
  getFeaturedTemplates: async () => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured')
    }

    const { data, error } = await supabase
      .from('design_templates')
      .select('*')
      .eq('is_featured', true)
      .order('created_at', { ascending: false })

    if (error) throw error
    return data
  },

  /**
   * Create design from template
   */
  createFromTemplate: async (templateId) => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured')
    }

    // Get template
    const { data: template, error: templateError } = await supabase
      .from('design_templates')
      .select('*')
      .eq('id', templateId)
      .single()

    if (templateError) throw templateError

    // Increment uses count
    await supabase
      .from('design_templates')
      .update({ uses_count: template.uses_count + 1 })
      .eq('id', templateId)

    // Create design from template
    return await designsService.createDesign({
      title: template.title,
      canvasData: template.canvas_data,
      thumbnail: template.thumbnail,
      width: 800,
      height: 600
    })
  }
}

export const storageService = {
  /**
   * Upload image to Supabase Storage
   */
  uploadImage: async (file, folder = 'images') => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured')
    }

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('User not authenticated')

    const fileExt = file.name.split('.').pop()
    const fileName = `${user.id}/${folder}/${Date.now()}.${fileExt}`

    const { data, error } = await supabase.storage
      .from('design-assets')
      .upload(fileName, file)

    if (error) throw error

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('design-assets')
      .getPublicUrl(fileName)

    return publicUrl
  },

  /**
   * Delete image from Supabase Storage
   */
  deleteImage: async (filePath) => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured')
    }

    const { error } = await supabase.storage
      .from('design-assets')
      .remove([filePath])

    if (error) throw error
    return true
  },

  /**
   * Upload design thumbnail
   */
  uploadThumbnail: async (dataUrl, designId) => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured')
    }

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('User not authenticated')

    // Convert base64 to blob
    const response = await fetch(dataUrl)
    const blob = await response.blob()
    
    const fileName = `${user.id}/thumbnails/${designId}.png`

    const { data, error } = await supabase.storage
      .from('design-assets')
      .upload(fileName, blob, {
        contentType: 'image/png',
        upsert: true
      })

    if (error) throw error

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('design-assets')
      .getPublicUrl(fileName)

    return publicUrl
  }
}

export const sharingService = {
  /**
   * Share design with user
   */
  shareDesign: async (designId, sharedWithUserId, permission = 'view') => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured')
    }

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('User not authenticated')

    const { data, error } = await supabase
      .from('design_shares')
      .insert([
        {
          design_id: designId,
          shared_by: user.id,
          shared_with: sharedWithUserId,
          permission
        }
      ])
      .select()
      .single()

    if (error) throw error
    return data
  },

  /**
   * Get designs shared with current user
   */
  getSharedDesigns: async () => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured')
    }

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('User not authenticated')

    const { data, error } = await supabase
      .from('design_shares')
      .select('*, designs(*), user_profiles!shared_by(username, avatar_url)')
      .eq('shared_with', user.id)

    if (error) throw error
    return data
  },

  /**
   * Remove share
   */
  removeShare: async (shareId) => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured')
    }

    const { error } = await supabase
      .from('design_shares')
      .delete()
      .eq('id', shareId)

    if (error) throw error
    return true
  }
}
