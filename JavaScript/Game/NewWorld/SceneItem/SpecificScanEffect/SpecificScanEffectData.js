"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecificScanEffectData = void 0;
const UE = require("ue"),
    QueryTypeDefine_1 = require("../../../../Core/Define/QueryTypeDefine"),
    EntitySystem_1 = require("../../../../Core/Entity/EntitySystem"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon"),
    TsBaseCharacter_1 = require("../../../Character/TsBaseCharacter"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    Global_1 = require("../../../Global"),
    GlobalData_1 = require("../../../GlobalData"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    SCAN_EFFECT_STOP_TIME = 1.6,
    TIMER_PERIOD = 5e3;
class SpecificScanEffectData {
    constructor(e, t, i, a = 1) {
        this.Id = 0, this.EffectActor = void 0, this.nQ1 = void 0, this.zZt = 0, this.sQ1 = 0, this.Ejd = 1, this
            .aQ1 = new Set, this.hQ1 = new Set, this.Id = e, this.EffectActor = t, this.nQ1 = i, this.zZt = 0, this
            .sQ1 = 0, this.Ejd = a
    }
    Update(e) {
        if (this.zZt += e * TimeUtil_1.TimeUtil.Millisecond, this.sQ1 >= SpecificScanEffectData
        .GetScanMaxDistance()) return !1;
        var e = UE.KismetMathLibrary.D_FInterpTo(0, SpecificScanEffectData.GetScanMaxDistance(), this.zZt, 1 /
                SCAN_EFFECT_STOP_TIME),
            e = (this.sQ1 = e, void 0 === SpecificScanEffectData.bsr && SpecificScanEffectData.lQ1(),
                SpecificScanEffectData.bsr.Radius = this.sQ1, TraceElementCommon_1.TraceElementCommon
                .SetStartLocation(SpecificScanEffectData.bsr, this.nQ1), TraceElementCommon_1.TraceElementCommon
                .SetEndLocation(SpecificScanEffectData.bsr, this.nQ1), TraceElementCommon_1.TraceElementCommon
                .SphereTrace(SpecificScanEffectData.bsr, "ChargeSlashScanEffectData")),
            t = (SpecificScanEffectData._Q1 = !0, Global_1.Global.BaseCharacter?.CharacterActorComponent?.Owner);
        if (e) {
            var i = SpecificScanEffectData.bsr.HitResult.Actors;
            for (let e = 0; e < i.Num(); e++) {
                var a = i.Get(e);
                void 0 === a || a === t || this.aQ1.has(a) || (ControllerHolder_1.ControllerHolder
                        .LevelGamePlayController.HandleScanResponse(a, this.Ejd) && this.aQ1.add(a), !a.IsA(
                            TsBaseCharacter_1.default.StaticClass())) || 0 === (a = a)
                    .Camp || this.hQ1.has(a) || (this.hQ1.add(a), (a = EntitySystem_1.EntitySystem.GetComponent(a
                            .EntityId, 221))
                        ?.Valid && a.AddTag(184255089))
            }
        }
        return !0
    }
    static lQ1() {
        this.bsr = UE.NewObject(UE.TraceSphereElement.StaticClass()), this.bsr.WorldContextObject = GlobalData_1
            .GlobalData.World, this.bsr.bIsSingle = !1, this.bsr.bIgnoreSelf = !0, this.bsr.AddObjectTypeQuery(
                QueryTypeDefine_1.KuroObjectTypeQuery.WorldDynamic), this.bsr.AddObjectTypeQuery(QueryTypeDefine_1
                .KuroObjectTypeQuery.Pawn), this.bsr.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery
                .KuroTrigger), this.bsr.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.PawnPlayer), this
            .bsr.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.PawnMonster), void 0 === this.j3 && (this
                .j3 = TimerSystem_1.TimerSystem.Forever(this.zye, TIMER_PERIOD))
    }
    static get MaxScanDistance() {
        return void 0 === this.cQ1 && (this.cQ1 = ConfigManager_1.ConfigManager.LevelGamePlayConfig
            ?.ScanMaxDistance ?? 0, this.cQ1 *= 100), this.cQ1
    }
    static get MaxScanInteractionEffectDistance() {
        return void 0 === this.dQ1 && (this.dQ1 = ConfigManager_1.ConfigManager.LevelGamePlayConfig
            ?.ScanShowInteractionEffectMaxDistance ?? 0, this.dQ1 *= 100), this.dQ1
    }
    static GetScanMaxDistance() {
        return Math.max(this.MaxScanDistance, this.MaxScanInteractionEffectDistance)
    }
}
exports.SpecificScanEffectData = SpecificScanEffectData, (_a = SpecificScanEffectData)
    .bsr = void 0, SpecificScanEffectData._Q1 = !1, SpecificScanEffectData.j3 = void 0, SpecificScanEffectData.zye =
() => {
        _a._Q1 ? _a._Q1 = !1 : (_a.bsr && (_a.bsr.Dispose(), _a.bsr = void 0), TimerSystem_1.TimerSystem.Remove(_a.j3),
            _a.j3 = void 0)
    }, SpecificScanEffectData.cQ1 = void 0, SpecificScanEffectData.dQ1 = void 0;
//# sourceMappingURL=SpecificScanEffectData.js.map
