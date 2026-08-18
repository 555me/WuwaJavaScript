"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActorFxEmoteModel = exports.ActorFxEmoteData = exports.DEFAULT_SOCKET_KEY = void 0;
const ModelBase_1 = require("../../../Core/Framework/ModelBase");
exports.DEFAULT_SOCKET_KEY = "__default";
class ActorFxEmoteData
{
    constructor()
    {
        this.SocketHandles = new Map
    }
}
exports.ActorFxEmoteData = ActorFxEmoteData;
class ActorFxEmoteModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.gMr = new Map
    }
    OnInit()
    {
        return !0
    }
    OnClear()
    {
        return this.gMr.clear(), !0
    }
    GetEntityData(t)
    {
        return this.gMr.get(t)
    }
    GetOrCreateEntityData(t)
    {
        let e = this.gMr.get(t);
        return e || (e = new ActorFxEmoteData; this.gMr.set(t, e)), e
    }
    RemoveEntityData(t)
    {
        this.gMr.delete(t)
    }
    ForEachEntityData(t)
    {
        for (var [e, r] of this.gMr) t(e, r)
    }
}
exports.ActorFxEmoteModel = ActorFxEmoteModel;
//# sourceMappingURL=ActorFxEmoteModel.js.map
