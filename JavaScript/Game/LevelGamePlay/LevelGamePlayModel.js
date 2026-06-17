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
UiLayer_1 = require("../Ui/UiLayer");
LevelEventLockMaskModule_1 = require("./LevelEventLockMaskModule");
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
        this.yev = void 0;
        this.Sev = void 0;
        this.EUe = () =>
        {
            this.SetWorldLoad(!0)
        };
        this.ZDe = () =>
        {
            this.LevelRestrictOperationBlockAll && UiLayer_1.UiLayer.SetShowMaskLayer("LevelEventSetPlayerOperation", !1)
        };
        this.JDe = () =>
        {
            this.LevelRestrictOperationBlockAll && UiLayer_1.UiLayer.SetShowMaskLayer("LevelEventSetPlayerOperation", !0)
        }
    }
    OnInit()
    {
        return this.pUe = !1;
        this.vUe = !0;
        this.MUe = new Queue_1.Queue;
        this.PreservedCollisionProfileMap = new WeakMap;
        this.EndPlayHookedActors = new WeakSet;
        this.yev = new Map;
        this.Sev = new Map, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.EUe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DisActiveBattleView; this.ZDe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActiveBattleView; this.JDe), !0
    }
    AddLoadNotify(e)
    {
        this.MUe.Push(e);
        this.UpdateLoadNotify()
    }
    SetWorldLoad(e)
    {
        this.pUe = e;
        this.UpdateLoadNotify()
    }
    SetWorldTeleport(e)
    {
        this.vUe = e;
        this.UpdateLoadNotify()
    }
    UpdateLoadNotify()
    {
        if (this.vUe && this.pUe)
            for (; !this.MUe.Empty;)
            {
                var e = this.MUe.Pop();
                e && e()
            }
    }
    ExecuteActionsNew(e, t, i)
    {
        ControllerHolder_1.ControllerHolder.LevelGeneralController.ExecuteActionsNew(e, t, i)
    }
    RegisterGuidePathHost(e, t)
    {
        if (!(e <= 0 || t <= 0) && this.yev && this.Sev)
        {
            this.yev.set(e, t);
            var i = this.Sev.get(e);
            if (i && 0 !== i.length)
            {
                this.Sev.delete(e);
                var s = EntitySystem_1.EntitySystem.GetComponent(t, 167);
                if (s)
                    for (const r of i) r(s)
            }
        }
    }
    UnregisterGuidePathHost(e, t)
    {
        e <= 0 || t <= 0 || this.yev && this.yev.get(e) === t && this.yev.delete(e)
    }
    GetGuidePathHost(e)
    {
        if (!(e <= 0))
        {
            e = this.yev?.get(e);
            if (!(void 0 === e || e <= 0)) return EntitySystem_1.EntitySystem.GetComponent(e, 167)
        }
    }
    RegisterPendingGuidePathHandler(i, s)
    {
        if (!(i <= 0) && this.yev && this.Sev)
        {
            var e = this.GetGuidePathHost(i);
            if (!e)
            {
                let e = this.Sev.get(i);
                return e || (e = []; this.Sev.set(i, e)), e.push(s), () =>
                {
                    var e;
                    t = this.Sev?.get(i);
                    t && (0 <= (e = t.indexOf(s)) && t.splice(e, 1); 0 === t.length) && this.Sev?.delete(i)
                }
            }
            s(e)
        }
    }
    OnClear()
    {
        return this.pUe = !1;
        this.vUe = !1;
        this.MUe = void 0;
        this.PreservedCollisionProfileMap = void 0;
        this.EndPlayHookedActors = void 0;
        this.yev?.clear();
        this.yev = void 0;
        this.Sev?.clear();
        this.Sev = void 0, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.EUe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DisActiveBattleView; this.ZDe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActiveBattleView; this.JDe), LevelEventLockMaskModule_1.LevelEventLockMaskModule.Clear(), !0
    }
}
exports.LevelGamePlayModel = LevelGamePlayModel;
//# sourceMappingURL=LevelGamePlayModel.js.map
