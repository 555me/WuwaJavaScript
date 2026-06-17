"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventAddTrialCharacter = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    GlobalData_1 = require("../../GlobalData"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    RoleDefine_1 = require("../../Module/RoleUi/RoleDefine"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventAddTrialCharacter extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.vLe = !1, this.MLe = void 0, this.RMd = void 0, this.wMd = 0, this.LMd =
            void 0, this.PMd = void 0
    }
    ExecuteInGm(e, t) {
        this.FinishExecute(!0)
    }
    ExecuteNew(e, t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 48, "[AddTrialEvent] 开始");
        this.vLe = e.AutoChange ?? !1, this.MLe = [];
        var r = e.CharacterGroupNew;
        if (r)
            for (const i of r) this.MLe.push(i.CharacterId);
        else
            for (const o of e.CharacterGroup) this.MLe.push(o);
        r = this.MLe.length;
        r <= 0 ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 48, "[AddTrialEvent] 无试用角色id，完成"), this.AMd(!
            1)) : (this.LMd = e.EnterRangeEntities, (e = e.ActiveRange) ? (this.RMd = Vector_1.Vector
            .Create(), this.RMd.FromConfigVector(e.CheckPoint), this.wMd = e.CheckEnterRange) : (this
            .RMd = void 0, this.wMd = 0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 48,
            "[AddTrialEvent] 开始等待"), this.PMd = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 48, "[AddTrialEvent] 等待超时"), this.PMd =
                void 0, this.AMd(!1)
        }, GlobalData_1.GlobalData.IsPlayInEditor ? 3e5 : 1e4 * r, void 0, "WaitAddTrialCharacter"))
    }
    OnTick(e) {
        this.PMd && (this.DMd() ? ModelManager_1.ModelManager.SceneTeamModel.IsTeamReady && this.AMd(!0) : this
            .xMd() && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 48, "[AddTrialEvent] 当前角色不在试用范围内"),
                this.AMd(!1)))
    }
    xMd() {
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
        if (!e) return !1;
        var t = this.RMd,
            r = this.wMd;
        if (t && 0 < this.wMd) {
            const o = e.GetComponent(3)
                .ActorLocationProxy;
            return Vector_1.Vector.DistSquared2D(o, t) > r * r
        }
        if (!this.LMd) return !1;
        let i = 0;
        const o = e.GetComponent(3)
            .ActorLocationProxy;
        var n = [];
        for (const s of this.LMd) {
            var a = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(s);
            if (a) {
                if (!a.IsInit) return !1;
                n.push(a.Entity)
            } else this.UMd(o, s) && i++
        }
        if (i !== this.LMd.length)
            for (const l of n)
                if (l.GetComponent(93)
                    ?.IsOverlappingPlayer()) return !1;
        return !0
    }
    DMd() {
        if (this.MLe && !(this.MLe.length <= 0))
            for (const e of this.MLe)
                if (!this.tPr(e)) return !1;
        return !0
    }
    UMd(e, t) {
        var r, i, o, t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t);
        return !!t && !!(r = t.Transform) && !!(t = (0, IComponent_1.getComponent)(t.ComponentsData,
            "BaseInfoComponent")) && (i = IComponent_1.aoiXyLayerValues[t.AoiLayer], t = IComponent_1
            .aoizLayerValues[t.AoiZRadius], (o = Vector_1.Vector.Create())
            .FromConfigVector(r.Pos), Vector_1.Vector.DistSquared2D(o, e) > i * i || 0 < t && Math.abs(o.Z -
                e.Z) > t)
    }
    tPr(e) {
        for (const r of ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems(!0)) {
            var t = r.GetConfigId;
            if (!(t <= RoleDefine_1.ROBOT_DATA_MIN_ID)) {
                t = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(t);
                if (t && t.GroupId === e) return r
            }
        }
    }
    AMd(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 48, "[AddTrialEvent] 编队等待结束"), e && this.vLe && this
            .MLe && (e = this.tPr(this.MLe[0])) && !e.IsControl() && ControllerHolder_1.ControllerHolder
            .SceneTeamController.RequestChangeRole(e.GetCreatureDataId()), this.PMd?.Remove(), this.PMd =
            void 0, this.FinishExecute(!0)
    }
}
exports.LevelEventAddTrialCharacter = LevelEventAddTrialCharacter;
//# sourceMappingURL=LevelEventAddTrialCharacter.js.map
