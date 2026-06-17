"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DeadEyeFloaterShooterView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    DeadEyeAimItem_1 = require("./DeadEyeAimItem"),
    DeadEyeFloaterShooterTargetItem_1 = require("./DeadEyeFloaterShooterTargetItem"),
    END_AUDIO_NAME = "play_sfx_motorcycle_dead_eye_slow_motion_end";
class DeadEyeFloaterShooterView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.UZd = void 0, this.Kti = [], this.QYm = 0, this.oTf = 0, this.OYf = void 0,
            this.f_g = 0, this.KYm = () => {
                this.QYm >= this.Kti.length || this.XYm()
                    .then(this.KYm)
            }, this.nTf = () => {
                0 !== ModelManager_1.ModelManager.DeadEyeModeModel.CurrentEnergy && 0 === this.oTf || 3 !==
                    ModelManager_1.ModelManager.DeadEyeModeModel.CurDeadEyeModeStage && this.GYf()
                    .then(() => {
                        this.CloseMe()
                    })
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [2, this.nTf]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.GetButton(2),
            e = (this.OYf = new LevelSequencePlayer_1.LevelSequencePlayer(e.RootUIComp), ModelManager_1
                .ModelManager.DeadEyeModeModel),
            t = e.GetFocusEntities(),
            e = e.GetTargetLocations();
        await this.$Zd(), await this.WZd(t, e)
    }
    OnAfterShow() {
        this.UZd?.ShowAsync()
    }
    OnTick(e) {
        this.oTf = 0, this.f_g += e;
        for (const i of this.Kti) i.OnTick(e), i.IsLocked && this.oTf++;
        var t = this.oTf === this.Kti.length;
        this.GetButton(2)
            ?.RootUIComp.SetUIActive(t), this.f_g * TimeUtil_1.TimeUtil.Millisecond * ModelManager_1
            .ModelManager.DeadEyeModeModel.TimeConsumption >= ModelManager_1.ModelManager.DeadEyeModeModel
            .MaxEnergy && this.nTf()
    }
    async $Zd() {
        this.UZd = new DeadEyeAimItem_1.DeadEyeAimItem, await this.UZd.CreateByActorAsync(this.GetItem(0)
            .GetOwner())
    }
    async WZd(e, t) {
        this.Kti.length = 0;
        var i, s = this.GetItem(1),
            r = [];
        for (const o of e) o.Valid && o.Entity?.IsInit && (i = o.Entity.GetComponent(1)) && (i =
            new DeadEyeFloaterShooterTargetItem_1.DeadEyeFloaterShooterTargetItem(i.ActorLocation, this.UZd
                .GetAimRange(), o), r.push(i.CreateByResourceIdAsync("UiItem_PointNew", s)), this.Kti.push(
                i));
        for (const h of t) {
            var a = new DeadEyeFloaterShooterTargetItem_1.DeadEyeFloaterShooterTargetItem(h.ToUeVector(), this
                .UZd.GetAimRange());
            r.push(a.CreateThenShowByResourceIdAsync("UiItem_PointNew", s)), this.Kti.push(a)
        }
        await Promise.all(r)
    }
    async XYm() {
        this.Kti[this.QYm].ShowAsync(), await TimerSystem_1.GameplayTimerSystem.Wait(200), this.QYm++
    }
    OnAfterDestroy() {
        AudioSystem_1.AudioSystem.PostEvent(END_AUDIO_NAME), ModelManager_1.ModelManager.DeadEyeModeModel
            .EnterNextStage()
    }
    async GYf() {
        var e = [];
        for (const t of this.Kti) t.IsLocked || e.push(t.PlayClickSequence());
        e.push(this.UZd?.HideAsync()), this.OYf?.PlayLevelSequenceByName("Close"), ModelManager_1.ModelManager
            .DeadEyeModeModel.EnterNextStage(), await Promise.all(e)
    }
}
exports.DeadEyeFloaterShooterView = DeadEyeFloaterShooterView;
//# sourceMappingURL=DeadEyeFloaterShooterView.js.map
