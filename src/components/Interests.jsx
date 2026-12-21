import React from 'react';

const groups = [
  {
    name: 'Tech Interests',
    items: ['AI & LLMs', 'Cloud Architecture', 'Web Development', 'DevOps'],
    tagClass:
      'bg-cyan-400/10 text-cyan-300 border-cyan-400/20 hover:bg-cyan-400/20',
  },
  {
    name: 'Personal Hobbies',
    items: ['Gaming', 'Coding Projects', 'Gym', 'Chilling'],
    tagClass:
      'bg-emerald-400/10 text-emerald-300 border-emerald-400/20 hover:bg-emerald-400/20',
  },
];

const Interests = () => (
  <div className="text-center min-[1263px]:text-left">
    <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
      Interests & Hobbies
    </p>
    {groups.map((group) => (
      <div key={group.name} className="mt-4">
        <p className="text-sm font-medium text-slate-300 mb-2">{group.name}</p>
        <div className="flex flex-wrap gap-2 justify-center min-[1263px]:justify-start">
          {group.items.map((item) => (
            <span
              key={item}
              className={`px-2.5 py-0.5 text-xs rounded-full border transition-colors ${group.tagClass}`}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    ))}
  </div>
);

export default Interests;
