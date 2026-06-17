"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowSetMotorSpeed = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
CommonDefine_1 = require("../../../Core/Define/CommonDefine");
Global_1 = require("../../Global");
LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowSetMotorSpeed extends LevelFlowActionBase_1.LevelFlowActionBase
{

    constructor()
    {

        super(...arguments);
        this.OPt = void 0
    }
    Init(e)
    {

        return this.OPt = e, this
    }
    OnExecute()
    {

        if (this.OPt)
        {

            var t = Global_1.Global.BaseCharacter?.CharacterActorComponent;
            if (t)
            {

                t = t.Entity.CheckGetComponent(245);
                if (t && t.VehicleEntity?.Valid)
                {

                    var r = this.OPt;
                    if ("Motorcycle" !== t.VehicleType) Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 72, `[SetMotorSpeed] EVehicleType${

t.VehicleType
}不是Motorcycle`, ["param", r]);
                    else
                    {

                        t = t.VehicleEntity.CheckGetComponent(250);
                        if (t)
                        {

                            if ("TargetSpeed" === r.SpeedConfig.Type)
                            {

                                var e = r.SpeedConfig.TargetSpeed * r.SpeedConfig.TargetSpeed;
                                s = t.ActorVelocityProxy.SizeSquared();
                                if (!(r.SpeedConfig.NotAllowSpeedAdjustmentIfExceed && e < s || r.SpeedConfig.NotAllowSpeedAdjustmentIfBelow && s < e))
                                {

                                    let e = 0;
                                    o = "";
                                    switch (r.SpeedConfig.ChangeSpeedCurve.Type)
                                    {

                                        case "Preset":
                                            e = r.SpeedConfig.ChangeSpeedCurve.PresetType;
                                            break;
                                        case "Custom":
                                            e = 13;
                                            o = r.SpeedConfig.ChangeSpeedCurve.CustomCurve
                                    }
                                    s = UE.KuroMovementBPLibrary.KuroEaseSpeedTo(t.Actor.VehicleMovementComponent, r.SpeedConfig.TargetSpeed * CommonDefine_1.MTOCM, e, r.SpeedConfig.TransitionTime, 1, o);
                                    0 === s && Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 72, "[SetMotorSpeed] KuroEaseSpeedTo 失败", ["param", r]);
                                    this.FinishExecute(0 !== s)
                                }
                            }
                        }
                        else this.FinishExecute(!1)
                    }
                }
                else this.FinishExecute(!1)
            }
            else this.FinishExecute(!1)
        }
        else this.FinishExecute(!1)
    }
}
exports.LevelFlowSetMotorSpeed = LevelFlowSetMotorSpeed;
//# sourceMappingURL=LevelFlowSetMotorSpeed.js.map
