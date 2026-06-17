"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchPopupRewardPanel = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    FloroRanchDefine_1 = require("../../FloroRanchDefine"),
    FloroRanchPopupRewardItem_1 = require("./FloroRanchPopupRewardItem");
class FloroRanchPopupRewardPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.DQu = void 0, this.Vyu = new Set, this.jyu = [], this.TDe = void 0, this.ST1 =
            void 0, this.Hyu = void 0, this.ARu = void 0, this.PQu = void 0, this.J_ = e => {
                for (const i of this.Vyu) i.Tick(e)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        const i = new CustomPromise_1.CustomPromise;
        var e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("RacingBetsRankChangeCurve");
        ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.CurveFloat, e => {
            this.ST1 = e, i.SetResult(void 0)
        }, 100, this.MemoryTag), await i.Promise
    }
    OnStart() {
        this.Hyu = this.GetItem(1), this.Hyu.SetUIActive(!1)
    }
    OnBeforeShow() {
        this.TDe = ModelManager_1.ModelManager.FloroRanchGamePlayModel.FloroRanchTimerSystem.Forever(this.J_,
            TimerSystem_1.MIN_TIME)
    }
    OnBeforeHide() {
        this.TDe && (ModelManager_1.ModelManager.FloroRanchGamePlayModel.FloroRanchTimerSystem.Remove(this.TDe),
            this.TDe = void 0)
    }
    async $yu() {
        let e = void 0;
        var i;
        return 0 < this.jyu.length ? e = this.jyu.pop() : (i = this.GetItem(0), e =
            new FloroRanchPopupRewardItem_1.FloroRanchPopupRewardItem, i = LguiUtil_1.LguiUtil.CopyItem(this
                .Hyu, i), await e.CreateThenShowByActorAsync(i.GetOwner()), e.InitCurve(this.ST1)), e
    }
    SSu(e) {
        this.Vyu.delete(e), this.jyu.push(e)
    }
    BindCoinTargetPos(e) {
        this.DQu = Vector_1.Vector.Create(e.X, e.Y, e.Z)
    }
    BindCoinChangeCallBack(e) {
        this.ARu = e
    }
    BindDiamondChangeCallBack(e) {
        this.PQu = e
    }
    async ShowPopupReward(e, i, a) {
        var r = Vector_1.Vector.Create(),
            t = e.GetRewardPopTransform();
        if (t)
            if (Vector_1.Vector.Create(t.GetLocation())
                .Addition(FloroRanchDefine_1.floroRanchPopupRewardOffset, r), ModelManager_1.ModelManager
                .FloroRanchGamePlayModel.IsSkip) 0 === i ? this.ARu(a) : 1 === i && this.PQu(a);
            else {
                var o = await this.$yu();
                switch (this.Vyu.add(o), o.FollowPosition(r), e.ShowCoinNiagara(a), i) {
                    case 0:
                        await this.MSu(r, o, a);
                        break;
                    case 1:
                        await this.ESu(r, o, a);
                        break;
                    case 2:
                        await this.ISu(r, o, a)
                }
            }
    }
    async MSu(e, i, a) {
        if (this.DQu) {
            var r = ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchCurrencyConfig(1);
            i.Refresh(a, r.GetSmallIcon()), i.PlayShowRewardAnim();
            const t = Vector_1.Vector.Create(),
                o = (e.Addition(FloroRanchDefine_1.floroRanchPopupRewardOffset, t), this.DQu);
            i.PopupReward(e, t, () => {
                AudioSystem_1.AudioSystem.PostEvent("play_ui_muchang_itemcost_close"), i
                    .PlayBezierCurve(t, o, () => {
                        i.PlayCloseRewardAnim()
                            .then(() => {
                                this.SSu(i)
                            }), this.ARu(a)
                    })
            }), await ModelManager_1.ModelManager.FloroRanchGamePlayModel.FloroRanchTimerSystem.Wait(
                FloroRanchDefine_1.FLORO_RANCH_REWARD_COIN_BEZIER_WAIT_TIME)
        }
    }
    async ESu(e, i, a) {
        var r = ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchCurrencyConfig(2),
            r = (i.Refresh(a, r.GetSmallIcon()), i.PlayShowRewardAnim(), Vector_1.Vector.Create()),
            e = (e.Addition(FloroRanchDefine_1.floroRanchPopupRewardOffset, r), i.PopupReward(e, r, () => {
                i.PlayHideRewardAnim()
                    .then(() => {
                        this.SSu(i)
                    }), this.PQu(a)
            }), ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetPopupRewardWaitTime());
        await ModelManager_1.ModelManager.FloroRanchGamePlayModel.FloroRanchTimerSystem.Wait(e)
    }
    async ISu(e, i, a) {
        var r = ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchCurrencyConfig(3),
            a = (i.Refresh(a, r.GetSmallIcon()), i.PlayShowRewardAnim(), Vector_1.Vector.Create()),
            r = (e.Addition(FloroRanchDefine_1.floroRanchPopupRewardOffset, a), i.PopupReward(e, a, () => {
                i.PlayHideRewardAnim()
                    .then(() => {
                        this.SSu(i)
                    })
            }), ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetPopupRewardWaitTime());
        await ModelManager_1.ModelManager.FloroRanchGamePlayModel.FloroRanchTimerSystem.Wait(r)
    }
}
exports.FloroRanchPopupRewardPanel = FloroRanchPopupRewardPanel;
//# sourceMappingURL=FloroRanchPopupRewardPanel.js.map
