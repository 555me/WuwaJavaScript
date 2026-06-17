"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DeadEyeFloaterShooterTargetItem = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    Global_1 = require("../../../Global"),
    CommonMarkItem_1 = require("../../../LevelGamePlay/Common/CommonMarkItem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
class DeadEyeFloaterShooterTargetItem extends CommonMarkItem_1.CommonMarkItem {
    constructor(e, t, s) {
        super(e), this.AimRange = t, this.TargetEntity = s, this.Ocm = !1, this.EQf = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    OnStart() {
        this.EQf = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this
            .UpdatePositionAndRotation(), this.GetItem(0)
            .SetUIActive(!1), this.Ocm = !1
    }
    async OnBeforeHideAsync() {
        var e;
        this.IsLocked && (e = new CustomPromise_1.CustomPromise, await this.EQf?.PlaySequenceAsync("Close", e))
    }
    OnTick(e) {
        var t;
        this.RootItem && !this.IsCreateOrCreating && (t = Global_1.Global.CharacterController) && (UE
            .GameplayStatics.D_ProjectWorldToScreen(t, this.TargetPosition, this.ScreenPositionRef), t = (0,
                puerts_1.$unref)(this.ScreenPositionRef), this.ScreenPosition.Set(t.X, t.Y), t =
            ModelManager_1.ModelManager.BattleUiModel, this.ScreenPosition.MultiplyEqual(t
                .ScreenPositionScale)
            .AdditionEqual(t.ScreenPositionOffset)
            .MultiplyEqual(this.PointTransport), t = this.ScreenPosition.AdditionEqual(this.Center), this
            .RootItem.SetAnchorOffset(t.ToUeVector2D()), this.IsLocked || (t = this.RootItem
                .GetAnchorOffset(), this.gzm(t) && (this.m7c(), this.Ocm = !0)), this.GetItem(0)
            .SetUIActive(this.IsLocked))
    }
    async PlayClickSequence() {
        var e = new CustomPromise_1.CustomPromise;
        await this.EQf?.PlaySequenceAsync("Click", e)
    }
    gzm(e) {
        var t = .5 * this.AimRange.X,
            s = .5 * this.AimRange.Y;
        return e.X >= -t && e.X <= t && e.Y >= -s && e.Y <= s
    }
    m7c() {
        this.IsLocked || (this.TargetEntity && ModelManager_1.ModelManager.DeadEyeModeModel.RecordLockedTarget(
            this.TargetEntity), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .DeadEyeModeTargetPointLocked), this.EQf?.PlayLevelSequenceByName("Start"))
    }
    get IsLocked() {
        return this.Ocm
    }
}
exports.DeadEyeFloaterShooterTargetItem = DeadEyeFloaterShooterTargetItem;
//# sourceMappingURL=DeadEyeFloaterShooterTargetItem.js.map
