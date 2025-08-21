import Vue from "vue";
import Vuex from "vuex"; // 添加这一行，显式导入 Vuex

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    user: null,
    isAuthenticated: false
  },
  mutations: {
    setUser(state, user) {
      state.user = user;
      state.isAuthenticated = !!user;
    },
	handleAdd(state, payload) {
	  const index = state.cartItems.findIndex(
	    item => item.id === payload.id
	  );
	  
	  if (index >= 0) {
	    state.cartItems[index].quantity += payload.quantity;
	  } else {
	    state.cartItems.push(payload);
	  }
	},
  },
  actions: {
    login({ commit }, user) {
      commit('setUser', user);
    },
    logout({ commit }) {
      commit('setUser', null);
    }
  }
});