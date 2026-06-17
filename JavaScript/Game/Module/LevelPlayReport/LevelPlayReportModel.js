"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelPlayReportModel = void 0;
const ModelBase_1 = require("../../../Core/Framework/ModelBase");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
IVar_1 = require("../../../UniverseEditor/Interface/IVar");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
MapUtil_1 = require("../Map/MapUtil");
class LevelPlayReportModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.gLl = new Map;
        this.pLl = new Map;
        this.fLl = new Map;
        this.cWl = new Map;
        this.Ox_ = new Map;
        this.Op1 = new Map;
        this.WSd = new Map;
        this.x5f = new Map;
        this.B5f = new Map
    }
    HasRequestDetail(e, t)
    {

        e = this.vLl(e, t);
        return this.gLl.get(e) ?? !1
    }
    SetRequestDetailFlag(e, t)
    {

        e = this.vLl(e, t);
        this.gLl.set(e, !0)
    }
    ResetDetailRequestFlag()
    {

        this.gLl.clear()
    }
    vLl(e, t)
    {

        return MapUtil_1.MapUtil.GetGamePlayKey(e, t)
    }
    UpdateSimpleReportMsg(e)
    {

        this.pLl.clear(), e.forEach(e =>
        {

            var t = this.vLl(e.r6n, e._ps);
            this.pLl.set(t, e)
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.LevelPlayReportSimpleUpdate)
    }
    GetSimpleReportMsgMap()
    {

        return this.pLl
    }
    UpdateLevelPlayStateMsg(e, t)
    {

        for (const d of e)
        {

            var s = d.r6n;
            for (const p of d.Uxs)
            {

                var i = this.vLl(s, p);
                this.cWl.delete(i);
                this.Ox_.delete(i);
                this.Op1.delete(i);
                this.WSd.delete(i);
                this.x5f.delete(i);
                this.B5f.delete(i)
            }
        }
        for (const u of t)
        {

            var r = u.qb_;
            a = u.Ob_;
            o = u.X4_;
            n = u.ASd;
            h = u.x3f;
            for (const f of new Set(Array.from(Object.keys(r).concat(Object.keys(a)).concat(Object.keys(o)).concat(Object.keys(n)).concat(Object.keys(h)))))
            {

                var l = Number(f);
                v = !!o[l] ? 5 : r[l];
                M = this.vLl(u.r6n, l);
                void 0 !== v && this.cWl.set(M, v), void 0 !== a[l] && this.Ox_.set(M, a[l]), void 0 !== o[l] ? this.Op1.set(M, o[l]) : this.Op1.delete(M), void 0 !== n[l] ? this.WSd.set(M, n[l]) : this.WSd.delete(M), void 0 !== h[l] ? (this.x5f.set(M, h[l].ogf); this.B5f.set(M, h[l].ngf)) : (this.x5f.delete(M); this.B5f.delete(M))
            }
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.LevelPlayStateDetailUpdate)
    }
    UpdateLevelPlayRewardsMsg(e, t, s, i)
    {

        e = this.vLl(e, t);
        this.x5f.set(e, s);
        this.B5f.set(e, i)
    }
    UpdateLevelPlayRewardMsgByNotify(e)
    {

        for (var [t, s] of Object.entries(e.x3f))
        {

            var i = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayConfig(Number(t));
            void 0 !== i && this.UpdateLevelPlayRewardsMsg(i.LevelId, Number(t), s.ogf, s.ngf)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.LevelPlayRewardDetailUpdate)
    }
    GetLevelPlayHideReason(e, t)
    {

        e = this.vLl(e, t);
        t = this.Op1.get(e);
        if (void 0 !== t) return ModelManager_1.ModelManager.MapModel.ParseHideReason(t)
    }
    GetLevelPlayStateMsgMap()
    {

        return this.cWl
    }
    GetLevelPlayIsUnlock(e, t)
    {

        e = this.vLl(e, t);
        return this.WSd.get(e) ?? !1
    }
    IsCommonLevelPlayComplete(e, t)
    {

        var s = this.vLl(e, t);
        return 3 === (this.cWl.get(s) ?? 0) || !((this.Ox_.get(s) ?? 0) <= 0) && 1 === ConfigManager_1.ConfigManager.MapConfig.GetMapMarkByRelativeId(t, e)?.HistoryState
    }
    IsCommonLevelPlayHide(e, t)
    {

        e = this.vLl(e, t);
        return 5 === (this.cWl.get(e) ?? 0)
    }
    IsCommonLevelPlayDiscover(e, t)
    {

        return !!this.IsCommonLevelPlayComplete(e, t) || (e = this.vLl(e, t), 0 < (this.cWl.get(e) ?? 0))
    }
    GetSimpleReportMsg(e, t)
    {

        e = this.vLl(e, t);
        return this.pLl.get(e)
    }
    UpdateDetailReportMsg(e, t, s)
    {

        var i = this.vLl(e, t);
        this.fLl.set(i, s), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.LevelPlayReportDetailUpdate, e, t)
    }
    GetVar(e, t, s)
    {

        e = this.vLl(e, t);
        t = this.fLl.get(e);
        if (void 0 !== t)
        {

            var i = t[s];
            if (void 0 !== i)
            {

                let e = void 0;
                switch ((0, IVar_1.getVarTypeByIndex)(i.iTs))
                {

                    case "Boolean":
                        e = i.rTs;
                        break;
                    case "Float":
                        e = i.sTs;
                        break;
                    case "Int":
                        e = MathUtils_1.MathUtils.LongToNumber(i.oTs);
                        break;
                    case "String":
                        e = i.nTs;
                        break;
                    default:
                        e = void 0
                }
                return e
            }
        }
    }
    IsLevelPlayReportComplete(e, t)
    {

        let s = 1;
        for (const i of ConfigManager_1.ConfigManager.LevelPlayReportConfig.GetLevelPlayReportConfig(t)?.Vars ?? []) this.GetVar(e, t, i) || (s = 0);
        return 1 === s
    }
    HaveLevelPlayReportRewardCanGet(e, t)
    {

        var s = ConfigManager_1.ConfigManager.LevelPlayReportConfig.GetLevelPlayReportConfig(t);
        i = this.GetSimpleReportMsg(e, t)?.Fb_ ?? 0;
        let r = 0;
        for (const a of s.Vars) this.GetVar(e, t, a) && (r += 1);
        return i < r
    }
    GetLevelPlayReportTarget(e, t)
    {

        var s = {

            States: [],
            ConditionTxtIds: [],
            GetBoxNum: 0
        };
        for (const o of ConfigManager_1.ConfigManager.LevelPlayReportConfig.GetLevelPlayReportConfig(t)?.Vars ?? []) this.GetVar(e, t, o) ? s.States.push(1) : s.States.push(0);
        var i = ConfigManager_1.ConfigManager.WorldMapConfig.GetPunishReportConfig(t);
        r = i?.CondDescription1 ?? "";
        a = i?.CondDescription2 ?? "";
        i = i?.CondDescription3 ?? "";
        r = (s.ConditionTxtIds.push(r), s.ConditionTxtIds.push(a), s.ConditionTxtIds.push(i); this.GetSimpleReportMsg(e, t));
        return s.GetBoxNum = r?.Fb_ ?? 0, s
    }
    GetLevelPlayRewardNodeIds(e, t)
    {

        e = this.vLl(e, t);
        return this.x5f.get(e) ?? []
    }
    GetLevelPlayRewardTreasureBoxIds(e, t)
    {

        e = this.vLl(e, t);
        return this.B5f.get(e) ?? []
    }
}
exports.LevelPlayReportModel = LevelPlayReportModel;
//# sourceMappingURL=LevelPlayReportModel.js.map
