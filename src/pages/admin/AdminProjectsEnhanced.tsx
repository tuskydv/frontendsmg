import React, { useState } from 'react';
import { useApp } from '../../context/AppContextEnhanced';
import { 
  Briefcase, 
  Plus, 
  X, 
  Users, 
  Award, 
  TrendingUp, 
  AlertCircle, 
  Edit, 
  Download,
  Mail,
  Phone
} from 'lucide-react';

export const AdminProjectsPage = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const { projects } = useApp();

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-gradient-to-br from-[#042A5B] via-[#063A75] to-[#0B4DA2] rounded-[30px] p-8 text-white shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-white/10 p-4 rounded-2xl"><Briefcase size={32} /></div>
            <div>
              <h1 className="text-3xl font-bold mb-2">Project Listing</h1>
              <p className="text-blue-100">View and manage all organizational projects</p>
            </div>
          </div>
          <button className="bg-white text-[#0B4DA2] px-5 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors flex items-center gap-2">
            <Plus size={18} />
            New Project
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-[20px] shadow-sm border border-gray-100 text-center">
          <p className="text-2xl font-bold text-[#1B254B]">23</p>
          <p className="text-xs text-gray-600">Active Projects</p>
        </div>
        <div className="bg-white p-5 rounded-[20px] shadow-sm border border-gray-100 text-center">
          <p className="text-2xl font-bold text-green-600">18</p>
          <p className="text-xs text-gray-600">On Track</p>
        </div>
        <div className="bg-white p-5 rounded-[20px] shadow-sm border border-gray-100 text-center">
          <p className="text-2xl font-bold text-yellow-600">3</p>
          <p className="text-xs text-gray-600">At Risk</p>
        </div>
        <div className="bg-white p-5 rounded-[20px] shadow-sm border border-gray-100 text-center">
          <p className="text-2xl font-bold text-red-600">2</p>
          <p className="text-xs text-gray-600">Delayed</p>
        </div>
      </div>

      <div className="space-y-4">
        {projects.map((project) => (
          <div key={project.id} className="bg-white p-6 rounded-[20px] shadow-sm border border-gray-100 hover:shadow-lg transition-all cursor-pointer" onClick={() => setSelectedProject(project)}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-bold text-[#1B254B]">{project.name}</h3>
                  <span className={`text-[10px] font-bold px-3 py-1 rounded-full ${
                    project.priority === 'Critical' ? 'bg-red-100 text-red-700' :
                    project.priority === 'High' ? 'bg-orange-100 text-orange-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {project.priority}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mb-2">{project.description}</p>
                <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                  <span>Department: {project.dept}</span>
                  <span>•</span>
                  <span>Manager: {project.manager}</span>
                  <span>•</span>
                  <span>Team Size: {project.team}</span>
                  <span>•</span>
                  <span>Deadline: {project.deadline}</span>
                </div>
              </div>
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                project.status === 'On Track' ? 'bg-green-100 text-green-700' :
                project.status === 'At Risk' ? 'bg-yellow-100 text-yellow-700' :
                'bg-red-100 text-red-700'
              }`}>
                {project.status}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="flex-1 bg-gray-200 h-3 rounded-full overflow-hidden">
                  <div className={`h-full ${project.progress >= 70 ? 'bg-green-500' : project.progress >= 40 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${project.progress}%` }}></div>
                </div>
                <span className="text-sm font-bold text-[#1B254B]">{project.progress}%</span>
              </div>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>Budget: {project.budget}</span>
                <span>Spent: {project.spent}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-in fade-in" onClick={() => setSelectedProject(null)}>
          <div className="bg-white rounded-[24px] max-w-6xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in slide-in-from-bottom-4" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-br from-[#042A5B] via-[#063A75] to-[#0B4DA2] p-6 rounded-t-[24px] text-white z-10">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-2xl font-bold">{selectedProject.name}</h2>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                      selectedProject.status === 'On Track' ? 'bg-green-500 text-white' :
                      selectedProject.status === 'At Risk' ? 'bg-yellow-500 text-white' :
                      'bg-red-500 text-white'
                    }`}>
                      {selectedProject.status}
                    </span>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                      selectedProject.priority === 'Critical' ? 'bg-red-500 text-white' :
                      selectedProject.priority === 'High' ? 'bg-orange-500 text-white' :
                      'bg-blue-500 text-white'
                    }`}>
                      {selectedProject.priority} Priority
                    </span>
                  </div>
                  <p className="text-blue-100 text-sm mb-3">{selectedProject.description}</p>
                  <div className="flex gap-6 text-sm">
                    <div>
                      <span className="text-blue-200">Manager:</span>
                      <span className="ml-2 font-bold">{selectedProject.manager}</span>
                    </div>
                    <div>
                      <span className="text-blue-200">Department:</span>
                      <span className="ml-2 font-bold">{selectedProject.dept}</span>
                    </div>
                    <div>
                      <span className="text-blue-200">Timeline:</span>
                      <span className="ml-2 font-bold">{selectedProject.startDate} to {selectedProject.deadline}</span>
                    </div>
                  </div>
                </div>
                <button onClick={() => setSelectedProject(null)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                  <X size={24} />
                </button>
              </div>
              
              {/* Progress Bar */}
              <div className="mt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold">Overall Progress</span>
                  <span className="text-xl font-bold">{selectedProject.progress}%</span>
                </div>
                <div className="w-full bg-white/20 h-4 rounded-full overflow-hidden">
                  <div className="bg-white h-full rounded-full transition-all" style={{ width: `${selectedProject.progress}%` }}></div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Budget Overview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
                  <p className="text-xs text-blue-600 font-bold mb-1">Total Budget</p>
                  <p className="text-2xl font-bold text-[#1B254B]">{selectedProject.budget}</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-xl border border-orange-200">
                  <p className="text-xs text-orange-600 font-bold mb-1">Amount Spent</p>
                  <p className="text-2xl font-bold text-[#1B254B]">{selectedProject.spent}</p>
                </div>
                <div className="bg-green-50 p-4 rounded-xl border border-green-200">
                  <p className="text-xs text-green-600 font-bold mb-1">Remaining</p>
                  <p className="text-2xl font-bold text-[#1B254B]">
                    ₹{(parseInt(selectedProject.budget.replace(/[₹,]/g, '')) - parseInt(selectedProject.spent.replace(/[₹,]/g, ''))).toLocaleString('en-IN')}
                  </p>
                </div>
              </div>

              {/* Team Members */}
              <div className="bg-gray-50 p-5 rounded-xl">
                <h3 className="font-bold text-[#1B254B] mb-4 flex items-center gap-2">
                  <Users size={20} className="text-[#0B4DA2]" />
                  Team Members ({selectedProject.teamMembers.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {(selectedProject.teamMembers || []).map((member, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-xl flex items-center gap-3 border border-gray-200">
                      <img src={member.avatar} alt={member.name} className="w-12 h-12 rounded-full border-2 border-blue-200" />
                      <div className="flex-1">
                        <p className="font-bold text-[#1B254B] text-sm">{member.name}</p>
                        <p className="text-xs text-gray-500">{member.role}</p>
                        <p className="text-xs text-blue-600">{member.email}</p>
                      </div>
                      <div className="flex gap-1">
                        <button className="p-2 bg-blue-50 text-[#0B4DA2] rounded-lg hover:bg-blue-100 transition-colors" title="Email">
                          <Mail size={14} />
                        </button>
                        <button className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors" title="Call">
                          <Phone size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Assets Assigned */}
              <div className="bg-gray-50 p-5 rounded-xl">
                <h3 className="font-bold text-[#1B254B] mb-4 flex items-center gap-2">
                  <Award size={20} className="text-[#0B4DA2]" />
                  Assets Assigned ({selectedProject.assets.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {(selectedProject.assets || []).map((asset, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-xl flex items-center justify-between border border-gray-200">
                      <div className="flex items-center gap-3">
                        <div className="bg-blue-100 p-2 rounded-lg">
                          <Briefcase size={18} className="text-[#0B4DA2]" />
                        </div>
                        <div>
                          <p className="font-bold text-[#1B254B] text-sm">{asset.name}</p>
                          <p className="text-xs text-gray-500">{asset.type} • Qty: {asset.quantity}</p>
                        </div>
                      </div>
                      <span className={`text-xs font-bold px-2 py-1 rounded ${
                        asset.status === 'Active' ? 'bg-green-100 text-green-700' :
                        asset.status === 'Reserved' ? 'bg-blue-100 text-blue-700' :
                        asset.status === 'In Transit' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-orange-100 text-orange-700'
                      }`}>
                        {asset.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Milestones */}
              <div className="bg-gray-50 p-5 rounded-xl">
                <h3 className="font-bold text-[#1B254B] mb-4 flex items-center gap-2">
                  <TrendingUp size={20} className="text-[#0B4DA2]" />
                  Project Milestones
                </h3>
                <div className="space-y-3">
                  {(selectedProject.milestones || []).map((milestone, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-xl border border-gray-200">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${
                            milestone.status === 'Completed' ? 'bg-green-500' :
                            milestone.status === 'In Progress' ? 'bg-blue-500' :
                            'bg-gray-300'
                          }`}></div>
                          <div>
                            <p className="font-bold text-[#1B254B] text-sm">{milestone.name}</p>
                            <p className="text-xs text-gray-500">Target: {milestone.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                            milestone.status === 'Completed' ? 'bg-green-100 text-green-700' :
                            milestone.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {milestone.status}
                          </span>
                          <span className="text-sm font-bold text-[#1B254B]">{milestone.completion}%</span>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                        <div className={`h-full ${
                          milestone.status === 'Completed' ? 'bg-green-500' :
                          milestone.status === 'In Progress' ? 'bg-blue-500' :
                          'bg-gray-300'
                        }`} style={{ width: `${milestone.completion}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Updates */}
              <div className="bg-gray-50 p-5 rounded-xl">
                <h3 className="font-bold text-[#1B254B] mb-4 flex items-center gap-2">
                  <AlertCircle size={20} className="text-[#0B4DA2]" />
                  Recent Updates
                </h3>
                <div className="space-y-3">
                  {(selectedProject.recentUpdates || []).map((update, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-xl border-l-4 border-[#0B4DA2]">
                      <p className="text-xs text-gray-500 mb-1">{update.date}</p>
                      <p className="text-sm text-[#1B254B]">{update.update}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="sticky bottom-0 bg-gray-50 p-6 border-t border-gray-200 rounded-b-[24px] flex gap-3">
              <button className="flex-1 bg-[#0B4DA2] text-white py-3 rounded-xl font-bold hover:bg-[#042A5B] transition-colors flex items-center justify-center gap-2">
                <Edit size={18} />
                Edit Project
              </button>
              <button className="flex-1 bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
                <Download size={18} />
                Download Report
              </button>
              <button className="bg-gray-200 text-gray-700 px-6 py-3 rounded-xl font-bold hover:bg-gray-300 transition-colors" onClick={() => setSelectedProject(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
