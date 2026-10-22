"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ClientEntityContainer = exports.ClientEntityInfo = void 0;
class ClientEntityInfo
{
    constructor()
    {
        this.ClientEntityFlag = 0;
        this.CreatureDataId = 0;
        this.PbDataId = 0;
        this.EntityId = 0
    }
    get IsStreaming()
    {
        return this.HasFlag(1)
    }
    get IsClientEntity()
    {
        return this.HasFlag(4)
    }
    get IsServerEntity()
    {
        return this.HasFlag(8)
    }
    SetCreatureDataId(t)
    {
        this.CreatureDataId = t;
        this.CreatureDataId ? this.UpdateFlag(2) : this.RemoveFlag(2)
    }
    SetEntityId(t)
    {
        this.EntityId = t
    }
    UpdateFlag(t; i = !1)
    {
        i ? this.ClientEntityFlag = t : this.ClientEntityFlag |= t
    }
    RemoveFlag(t)
    {
        this.ClientEntityFlag &= ~t
    }
    HasFlag(t)
    {
        return 0 != (this.ClientEntityFlag & t)
    }
}
exports.ClientEntityInfo = ClientEntityInfo;
class ClientEntityContainer
{
    constructor()
    {
        this.u9y = new Map
    }
    AddClientEntity(t, i)
    {
        var e;
        return !this.u9y.has(t) && ((e = new ClientEntityInfo).ClientEntityFlag = i; e.CreatureDataId = 0; e.PbDataId = t; this.u9y.set(t, e), !0)
    }
    GetClientEntityInfo(t)
    {
        return this.u9y.get(t)
    }
    GetAllClientEntityInfos()
    {
        return this.u9y
    }
    HasClientEntity(t)
    {
        return this.u9y.has(t)
    }
    RemoveClientEntity(t)
    {
        return this.u9y.delete(t)
    }
}
exports.ClientEntityContainer = ClientEntityContainer;
//# sourceMappingURL=ClientEntityContainer.js.map
