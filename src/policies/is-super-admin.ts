// src/policies/is-super-admin.ts


const isSuperAdmin = (ctx) => {
  const { user } = ctx.state;
  return !!user && user.role?.name === 'Super Admin';
};

export default isSuperAdmin;
