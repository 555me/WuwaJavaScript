"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventDriveMotorInSpecConfig = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    MathCommon_1 = require("../../../Core/Utils/Math/MathCommon"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    LevelGamePlayUtils_1 = require("../LevelGamePlayUtils"),
    LevelGeneralBase_1 = require("../LevelGeneralBase"),
    sprintTagId = -245961927,
    rotateTagId = 1645802634,
    JUMP_PLATFORM_BLUEPRINT_TYPE = "branch3.0_135_Gameplay129_1_3";
class LevelEventDriveMotorInSpecConfig extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.u8f = void 0, this.c8f = void 0, this.jgl = [], this.Xte = void 0, this.hic = void 0, this.E8f = e => {
            this.Interrupt("失败: OnVehicleBeenLeaved, " + e.ExitType)
        }, this.bpr = e => {
            this.Interrupt("失败: OnTeleportStart: " + e)
        }, this.zpe = (e, t) => {
            t.Id === this.hic?.Id && this.Interrupt("失败: OnRemoveEntity: " + e)
        }, this.$an = () => {
            this.Interrupt("失败: OnStartFlow")
        }, this.I8f = (e, t) => {
            this.Interrupt(`失败: OnCharBeforeSkillWithTarget: ${e}, IsAutonomousProxy: ` + t)
        }
    }
    Interrupt(e) {
        this.u8f && TimerSystem_1.TimerSystem.Has(this.u8f) && TimerSystem_1.TimerSystem.Remove(this.u8f), this.u8f = void 0, this.c8f?.SetResult(e), this.c8f = void 0
    }
    OnFailure() {
        this.ClearAndLogReport(0)
    }
    OnFinish() {
        this.ClearAndLogReport(1)
    }
    ClearAndLogReport(e) {
        if (this.Xte?.Valid)
            for (const i of this.jgl) this.Xte.RemoveTag(i);
        var t;
        this.Xte = void 0, this.jgl.length = 0, this.hic && (EventSystem_1.EventSystem.HasWithTarget(this.hic, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.E8f) && EventSystem_1.EventSystem.RemoveWithTarget(this.hic, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.E8f), EventSystem_1.EventSystem.HasWithTarget(this.hic, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this.I8f) && EventSystem_1.EventSystem.RemoveWithTarget(this.hic, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this.I8f), LevelEventDriveMotorInSpecConfig.w6f.has(this.hic.Id)) && LevelEventDriveMotorInSpecConfig.w6f.delete(this.hic.Id), this.hic = void 0, EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.TeleportStart, this.bpr) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportStart, this.bpr), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.RemoveEntity, this.zpe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity, this.zpe), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnStartFlow, this.$an) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnStartFlow, this.$an), 1 !== this.BaseContext?.Type && 5 !== this.BaseContext?.Type || (t = LevelGamePlayUtils_1.LevelGamePlayUtils.GetEntityHandle(void 0, this.BaseContext)?.Entity?.CheckGetComponent(0))?.GetPbEntityInitData()?.BlueprintType === JUMP_PLATFORM_BLUEPRINT_TYPE && ControllerHolder_1.ControllerHolder.LevelPlayController.LogReportMotorcycleLevelPlay(t.GetPbDataId(), 1, !0, e)
    }
    async uQf(e, t) {
        if (this.hic?.Valid) {
            var i = this.hic.CheckGetComponent(247);
            if (this.Xte = this.hic.CheckGetComponent(217), i && this.Xte) {
                var o = e;
                if (o.Duration < MathCommon_1.MathCommon.KindaSmallNumber) Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 72, "[DriveMotorInSpecConfig] params 配置问题", ["Duration", o.Duration]), this.FinishExecute(!1);
                else {
                    if (o.DisableInput)
                        for (const s of o.DisableInput) switch (s) {
                            case "Left":
                            case "Right":
                                this.jgl.push(rotateTagId)
                        }
                    switch (o.MotorParamsChangeConfig.Type) {
                        case "SpeedUp":
                            this.jgl.push(o.MotorParamsChangeConfig.SpeedUpTagId), this.jgl.push(sprintTagId);
                            break;
                        case "SpeedDown":
                            this.jgl.push(o.MotorParamsChangeConfig.SpeedDownTagId)
                    }
                    LevelEventDriveMotorInSpecConfig.w6f.add(this.hic.Id);
                    for (const n of this.jgl) this.Xte.AddTag(n);
                    this.c8f = new CustomPromise_1.CustomPromise, EventSystem_1.EventSystem.AddWithTarget(this.hic, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.E8f), EventSystem_1.EventSystem.AddWithTarget(this.hic, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this.I8f), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportStart, this.bpr), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnStartFlow, this.$an), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity, this.zpe), this.u8f = TimerSystem_1.TimerSystem.Delay(e => {
                        this.c8f?.SetResult(`成功: 时间${e}ms`)
                    }, o.Duration * CommonDefine_1.MILLIONSECOND_PER_SECOND);
                    i = await this.c8f.Promise;
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 72, "[DriveMotorInSpecConfig] 完成: " + i), this.FinishExecute(!0)
                }
            } else this.FinishExecute(!1)
        } else this.FinishExecute(!1)
    }
    ExecuteNew(e, t) {
        var i, o = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        o ? (i = o.Entity.CheckGetComponent(242)) && i.VehicleEntity?.Valid ? "Motorcycle" !== i.VehicleType ? (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 72, `[DriveMotorInSpecConfig] EVehicleType ${i.VehicleType}不是Motorcycle`, ["context", t], ["param", e]), this.FinishExecute(!1)) : LevelEventDriveMotorInSpecConfig.w6f.has(i.VehicleEntity.Id) ? (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 72, `[DriveMotorInSpecConfig] 摩托实体${i.VehicleEntity.Id}正在执行行为中`, ["context", t], ["param", e]), this.FinishExecute(!1)) : (this.hic = i.VehicleEntity, this.uQf(e, t)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 72, "[DriveMotorInSpecConfig] driveComp或者VehicleEntity 无效", ["driveComp", i], ["vehicleEntity", i?.VehicleEntity], ["context", t], ["param", e]), this.FinishExecute(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 72, "[DriveMotorInSpecConfig] playerActorComp 无效", ["characterActorComp", o], ["context", t], ["param", e]), this.FinishExecute(!1))
    }
}(exports.LevelEventDriveMotorInSpecConfig = LevelEventDriveMotorInSpecConfig).w6f = new Set;
//# sourceMappingURL=LevelEventDriveMotorInSpecConfig.js.map