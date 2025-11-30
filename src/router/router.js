import App from '../App'

export default [{
    path: '/',
    component: App,
    children: [{
        path: '',
        component: r => require.ensure([], () => r(require('../page/login')), 'login')
    }, {
        path: '/login',
        component: r => require.ensure([], () => r(require('../page/login')), 'login')
    }, {
        path: '/register',
        component: r => require.ensure([], () => r(require('../page/register')), 'register')
    }, {
        path: '/start',
        component: r => require.ensure([], () => r(require('../page/start')), 'start')
    }, {
        path: '/home',
        component: r => require.ensure([], () => r(require('../page/home')), 'home')
    }, {
        path: '/item',
        component: r => require.ensure([], () => r(require('../page/item')), 'item')
    }, {
        path: '/score',
        component: r => require.ensure([], () => r(require('../page/score')), 'score')
    }, {
        path: '/question',
        component: r => require.ensure([], () => r(require('../page/question')), 'question')
    }, {
        path: '/profile',
        component: r => require.ensure([], () => r(require('../page/profile')), 'profile')
    }, {
        path: '/favorites',
        component: r => require.ensure([], () => r(require('../page/favorites')), 'favorites')
    }, {
        path: '/wrongQuestions',
        component: r => require.ensure([], () => r(require('../page/wrongQuestions')), 'wrongQuestions')
    }]
}]