"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DeadEyeModeView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    DeadEyeAimItem_1 = require("./DeadEyeAimItem"),
    DeadEyeProgressItem_1 = require("./DeadEyeProgressItem"),
    DeadEyeTargetItem_1 = require("./DeadEyeTargetItem");
class DeadEyeModeView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.UZd = void 0, this.Acm = void 0, this.Kti = [], this.QYm = 0, this.oTf = 0,
            this.OYf = void 0, this.m2n = void 0, this.Ldg = () => {
                this.oTf = 0;
                for (const t of this.Kti) t.IsLocked && this.oTf++;
                var e = this.oTf === this.Kti.length;
                this.GetButton(5)
                    ?.SetEnable(0 < this.oTf), e && 2 === ModelManager_1.ModelManager.DeadEyeModeModel
                    .CurDeadEyeModeStage && (this.GetItem(4)
                        ?.SetUIActive(!0), this.m2n?.PlayLevelSequenceByName("Start"))
            }, this.KYm = () => {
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
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [5, this.nTf]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.GetItem(4),
            e = (this.m2n = new LevelSequencePlayer_1.LevelSequencePlayer(e), e?.SetUIActive(!1), this
                .GetButton(5)),
            e = (this.OYf = new LevelSequencePlayer_1.LevelSequencePlayer(e.RootUIComp), ModelManager_1
                .ModelManager.DeadEyeModeModel),
            t = e.GetFocusEntities(),
            e = e.GetTargetLocations();
        await this.$Zd(), await this.yfl(), await this.WZd(t, e), this.oTf = 0, this.GetButton(5)
            ?.SetEnable(!1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .DeadEyeModeTargetPointLocked, this.Ldg)
    }
    OnAfterShow() {
        this.YYm(), this.Acm?.Show(), this.UZd?.ShowAsync()
    }
    OnAfterDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DeadEyeModeTargetPointLocked, this.Ldg),
            ModelManager_1.ModelManager.DeadEyeModeModel.EnterNextStage()
    }
    OnTick(e) {
        for (const t of this.Kti) t.OnTick(e);
        this.Acm?.OnTick(e), 0 === ModelManager_1.ModelManager.DeadEyeModeModel.CurrentEnergy && this.nTf()
    }
    async $Zd() {
        this.UZd = new DeadEyeAimItem_1.DeadEyeAimItem, await this.UZd.CreateByActorAsync(this.GetItem(0)
            .GetOwner())
    }
    async yfl() {
        this.Acm = new DeadEyeProgressItem_1.DeadEyeProgressItem;
        var e = ModelManager_1.ModelManager.MotorcycleDevelopModel.IsLinkTimeNodeActivated(),
            t = this.GetItem(2),
            i = this.GetItem(3),
            e = (t.SetUIActive(!e), i.SetUIActive(e), e ? i : t);
        await this.Acm.CreateByActorAsync(e.GetOwner())
    }
    async WZd(e, t) {
        this.Kti.length = 0;
        var i, s = this.GetItem(1),
            a = [];
        for (const o of e) o.Valid && o.Entity?.IsInit && (i = o.Entity.GetComponent(1)) && (i =
            new DeadEyeTargetItem_1.DeadEyeTargetItem(i.ActorLocation, this.UZd.GetAimRange(), o), a.push(i
                .CreateByResourceIdAsync("UiItem_LaHaiLuoTiaoTaiPointNew", s)), this.Kti.push(i));
        for (const h of t) {
            var r = new DeadEyeTargetItem_1.DeadEyeTargetItem(h.ToUeVector(), this.UZd.GetAimRange());
            a.push(r.CreateThenShowByResourceIdAsync("UiItem_LaHaiLuoTiaoTaiPointNew", s)), this.Kti.push(r)
        }
        await Promise.all(a)
    }
    YYm() {
        this.Kti.sort((e, t) => e.GetScreenPositionWithoutClamp()
            .X - t.GetScreenPositionWithoutClamp()
            .X), this.QYm = 0, this.Kti.length && this.KYm()
    }
    async XYm() {
        this.Kti[this.QYm].ShowAsync(), await TimerSystem_1.GameplayTimerSystem.Wait(200), this.QYm++
    }
    async GYf() {
        var e = [];
        for (const i of this.Kti) i.IsLocked ? e.push(i.PlayClickSequence()) : e.push(i.HideAsync());
        e.push(this.UZd?.HideAsync()), e.push(this.Acm?.HideAsync()), this.OYf?.PlayLevelSequenceByName(
        "Close");
        var t = new CustomPromise_1.CustomPromise;
        this.m2n?.PlaySequenceAsync("Close", t), e.push(t), ModelManager_1.ModelManager.DeadEyeModeModel
            .EnterNextStage(), await Promise.all(e)
    }
}
exports.DeadEyeModeView = DeadEyeModeView;
//# sourceMappingURL=DeadEyeModeView.js.map
