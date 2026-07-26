"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelGamePlayModel = void 0;
const Queue_1 = require("../../Core/Container/Queue");
EntitySystem_1 = require("../../Core/Entity/EntitySystem");
ModelBase_1 = require("../../Core/Framework/ModelBase");
EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
ControllerHolder_1 = require("../Manager/ControllerHolder");
LevelEventLockMaskModule_1 = require("./LevelEventLockMaskModule");
OperationRestrictUtils_1 = require("./OperationRestrict/OperationRestrictUtils");
class LevelGamePlayModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.pUe = !1;
        this.vUe = !1;
        this.MUe = void 0;
        this.LevelRestrictOperationBlockAll = !1;
        this.FlowerPollutionManager = void 0;
        this.PreservedCollisionProfileMap = void 0;
        this.EndPlayHookedActors = void 0;
        this.htv = void 0;
        this.ltv = void 0;
        this.EUe = () =>
        {
            this.SetWorldLoad(!0)
        };
        this.ZDe = () =>
        {
            this.LevelRestrictOperationBlockAll && OperationRestrictUtils_1.OperationRestrictUtils.SetInputBlockRestrict(!1)
        };
        this.JDe = () =>
        {
            this.LevelRestrictOperationBlockAll && OperationRestrictUtils_1.OperationRestrictUtils.SetInputBlockRestrict(!0)
        }
    }
    OnInit()
    {
        return this.pUe = !1;
        this.vUe = !0;
        this.MUe = new Queue_1.Queue;
        this.PreservedCollisionProfileMap = new WeakMap;
        this.EndPlayHookedActors = new WeakSet;
        this.htv = new Map;
        this.ltv = new Map, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.EUe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DisActiveBattleView; this.ZDe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActiveBattleView; this.JDe), !0
    }
    AddLoadNotify(t)
    {
        this.MUe.Push(t);
        this.UpdateLoadNotify()
    }
    SetWorldLoad(t)
    {
        this.pUe = t;
        this.UpdateLoadNotify()
    }
    SetWorldTeleport(t)
    {
        this.vUe = t;
        this.UpdateLoadNotify()
    }
    UpdateLoadNotify()
    {
        if (this.vUe && this.pUe)
            for (; !this.MUe.Empty;)
            {
                var t = this.MUe.Pop();
                t && t()
            }
    }
    ExecuteActionsNew(t, e, i)
    {
        ControllerHolder_1.ControllerHolder.LevelGeneralController.ExecuteActionsNew(t, e, i)
    }
    RegisterGuidePathHost(t, e)
    {
        if (!(t <= 0 || e <= 0) && this.htv && this.ltv)
        {
            this.htv.set(t, e);
            var i = this.ltv.get(t);
            if (i && 0 !== i.length)
            {
                this.ltv.delete(t);
                var s = EntitySystem_1.EntitySystem.GetComponent(e, 168);
                if (s)
                    for (const r of i) r(s)
            }
        }
    }
    UnregisterGuidePathHost(t, e)
    {
        t <= 0 || e <= 0 || this.htv && this.htv.get(t) === e && this.htv.delete(t)
    }
    GetGuidePathHost(t)
    {
        if (!(t <= 0))
        {
            t = this.htv?.get(t);
            if (!(void 0 === t || t <= 0)) return EntitySystem_1.EntitySystem.GetComponent(t, 168)
        }
    }
    RegisterPendingGuidePathHandler(i, s)
    {
        if (!(i <= 0) && this.htv && this.ltv)
        {
            var t = this.GetGuidePathHost(i);
            if (!t)
            {
                let t = this.ltv.get(i);
                return t || (t = []; this.ltv.set(i, t)), t.push(s), () =>
                {
                    var t;
                    e = this.ltv?.get(i);
                    e && (0 <= (t = e.indexOf(s)) && e.splice(t, 1); 0 === e.length) && this.ltv?.delete(i)
                }
            }
            s(t)
        }
    }
    OnClear()
    {
        return this.pUe = !1;
        this.vUe = !1;
        this.MUe = void 0;
        this.PreservedCollisionProfileMap = void 0;
        this.EndPlayHookedActors = void 0;
        this.htv?.clear();
        this.htv = void 0;
        this.ltv?.clear();
        this.ltv = void 0, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.EUe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DisActiveBattleView; this.ZDe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActiveBattleView; this.JDe), LevelEventLockMaskModule_1.LevelEventLockMaskModule.Clear(), !0
    }
}
exports.LevelGamePlayModel = LevelGamePlayModel;
//# sourceMappingURL=LevelGamePlayModel.js.map
