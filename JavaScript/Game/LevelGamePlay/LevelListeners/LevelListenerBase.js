"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelListenerBase = void 0;
class LevelListenerBase
{

    constructor()
    {

        this.ListeningInfo = void 0;
        this.Callback = void 0;
        this.Context = void 0;
        this.IsListeningInternal = !1
    }
    get IsListening()
    {

        return this.IsListeningInternal
    }
    Listen(s, t, i, ...e)
    {

        this.IsListeningInternal || (this.IsListeningInternal = !0; this.ListeningInfo = s; this.Callback = t; this.Context = i; this.OnListen(s, t, i, ...e))
    }
    OnListen(s, t, i)
    {}
    UnListen()
    {

        this.IsListeningInternal && (this.OnUnListen(); this.IsListeningInternal = !1; this.ListeningInfo = void 0; this.Callback = void 0; this.Context = void 0)
    }
    OnUnListen()
    {}
}
exports.LevelListenerBase = LevelListenerBase;
//# sourceMappingURL=LevelListenerBase.js.map
