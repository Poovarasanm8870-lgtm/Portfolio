import React, { useState } from 'react';
import { Plus, Edit2, Trash2, FolderGit2, Upload, ExternalLink, Sparkles, X, Check, Eye } from 'lucide-react';
import { GithubIcon } from '../../components/common/Icons';

import { usePortfolio } from '../../context/PortfolioContext';
import { dataService } from '../../services/dataService';

export const AdminProjects = () => {
  const { projects, saveProject, deleteProject } = usePortfolio();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [uploading, setUploading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image_url: '',
    github_url: '',
    demo_url: '',
    case_study_url: '',
    technologiesStr: '',
    category: 'Web Development',
    featured: true,
    challenges: '',
    outcome: ''
  });

  const categories = ['Web Development', 'Full Stack / Web', 'Mobile App'];

  const handleOpenAdd = () => {
    setEditingProject(null);
    setFormData({
      title: '',
      description: '',
      image_url: '',
      github_url: '',
      demo_url: '',
      case_study_url: '',
      technologiesStr: 'HTML, CSS, JavaScript',
      category: 'Web Development',
      featured: true,
      challenges: '',
      outcome: ''
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (project) => {
    setEditingProject(project);
    setFormData({
      title: project.title || '',
      description: project.description || '',
      image_url: project.image_url || '',
      github_url: project.github_url || '',
      demo_url: project.demo_url || '',
      case_study_url: project.case_study_url || '',
      technologiesStr: project.technologies ? project.technologies.join(', ') : '',
      category: project.category || 'Web Development',
      featured: project.featured !== false,
      challenges: project.challenges || '',
      outcome: project.outcome || ''
    });
    setIsModalOpen(true);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const publicUrl = await dataService.uploadImage(file, 'project-images');
      if (publicUrl) {
        setFormData((prev) => ({ ...prev, image_url: publicUrl }));
      }
    } catch (err) {
      alert('Failed to upload image.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title) return;

    const techArray = formData.technologiesStr
      ? formData.technologiesStr.split(',').map((t) => t.trim()).filter(Boolean)
      : ['HTML', 'CSS', 'JavaScript'];

    const payload = {
      title: formData.title,
      description: formData.description,
      image_url: formData.image_url,
      github_url: formData.github_url,
      demo_url: formData.demo_url,
      case_study_url: formData.case_study_url,
      technologies: techArray,
      category: formData.category,
      featured: formData.featured,
      challenges: formData.challenges,
      outcome: formData.outcome
    };

    if (editingProject) {
      payload.id = editingProject.id;
    }

    await saveProject(payload);
    setIsModalOpen(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this project permanently?')) {
      await deleteProject(id);
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">Projects Management</h2>
          <p className="text-xs text-slate-500">Add new projects, update live links, image assets, and technical details.</p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 rounded-xl bg-gradient-primary text-white font-bold text-xs shadow-md hover:shadow-lg transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Project</span>
        </button>
      </div>

      {/* Projects Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
              <tr>
                <th className="py-4 px-6">Image</th>
                <th className="py-4 px-6">Project Title</th>
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-6">Technologies</th>
                <th className="py-4 px-6">Featured</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {projects && projects.length > 0 ? (
                projects.map((project) => (
                  <tr key={project.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-6">
                      <img
                        src={project.image_url}
                        alt={project.title}
                        className="w-16 h-10 rounded-lg object-cover border border-slate-200 bg-slate-100"
                      />
                    </td>
                    <td className="py-4 px-6 font-bold text-slate-900">
                      {project.title}
                    </td>
                    <td className="py-4 px-6 text-slate-600">
                      {project.category}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex flex-wrap gap-1">
                        {project.technologies && project.technologies.slice(0, 3).map((t, idx) => (
                          <span key={idx} className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-semibold text-slate-700">
                            {t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      {project.featured ? (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[10px] flex items-center gap-1 w-fit">
                          <Sparkles className="w-3 h-3 text-emerald-500" /> Featured
                        </span>
                      ) : (
                        <span className="text-slate-400">Regular</span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-right space-x-2">
                      {project.demo_url && (
                        <a
                          href={project.demo_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 inline-block rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                          title="Preview Live Site"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      <button
                        onClick={() => handleOpenEdit(project)}
                        className="p-2 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                        title="Edit Project"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(project.id)}
                        className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        title="Delete Project"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-slate-400">
                    No projects found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Project Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs overflow-y-auto">
          <div className="w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 border border-slate-200 my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-xl font-bold text-slate-900">
                {editingProject ? 'Edit Project' : 'Add New Project'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-slate-600">Project Title *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Smart-Restaurant"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-slate-600">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase text-slate-600">Project Description *</label>
                <textarea
                  rows="3"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe the application features and overview..."
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500 resize-none"
                />
              </div>

              {/* Image Upload */}
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase text-slate-600">Project Image (Supabase Storage)</label>
                <div className="flex items-center gap-4">
                  {formData.image_url && (
                    <img src={formData.image_url} alt="Preview" className="w-16 h-12 object-cover rounded-lg border" />
                  )}
                  <label className="px-4 py-2 rounded-xl bg-indigo-50 text-indigo-700 font-bold text-xs cursor-pointer border border-indigo-200 flex items-center gap-2">
                    <Upload className="w-4 h-4" />
                    <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                </div>
                <input
                  type="url"
                  value={formData.image_url}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                  placeholder="Or paste image URL"
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 text-xs mt-2"
                />
              </div>

              {/* Technologies */}
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase text-slate-600">Technologies (comma separated)</label>
                <input
                  type="text"
                  value={formData.technologiesStr}
                  onChange={(e) => setFormData({ ...formData, technologiesStr: e.target.value })}
                  placeholder="HTML, CSS, Tailwind CSS, JavaScript"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              {/* URLs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-slate-600">Live Demo URL</label>
                  <input
                    type="url"
                    value={formData.demo_url}
                    onChange={(e) => setFormData({ ...formData, demo_url: e.target.value })}
                    placeholder="https://poovarasanm8870-lgtm.github.io/Smart-Restaurant/"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-slate-600">GitHub Repository URL</label>
                  <input
                    type="url"
                    value={formData.github_url}
                    onChange={(e) => setFormData({ ...formData, github_url: e.target.value })}
                    placeholder="https://github.com/Poovarasanm8870-lgtm/Smart-Restaurant"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="proj_featured"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="w-4 h-4 text-indigo-600 rounded"
                />
                <label htmlFor="proj_featured" className="text-xs font-bold text-slate-700 cursor-pointer">
                  Feature this project on top of the portfolio showcase
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-slate-600 font-bold text-xs hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-primary text-white font-bold text-xs shadow-md"
                >
                  Save Project
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
