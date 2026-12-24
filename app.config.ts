export default defineAppConfig({
  theme: {
    primaryColor: '#ababab',
  },
  ui: {
    primary: 'red',
    gray: 'zinc',
    accordion: {
      default: {
        truncate: false, // wrap long titles instead of cutting them off
      },
    },
    popover: {
      container:
          'z-50 group', // z-50 is for the popover to be on top of the sidebar
    },
  },
});
