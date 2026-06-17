"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityPageSelectContent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    ActivityBubbleComponent_1 = require("./ActivityBubbleComponent");
class ActivityPageSelectContent extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.uFe = void 0, this.kel = void 0, this.U5e = !1, this.Srg =
            void 0, this.Mrg = !1, this.kOe = t => {
                this.Srg.RefreshBubble(this.Pe)
            }, this.cJs = t => {
                this.Pe?.Id && this.Pe.Id === t && (this.P5e(), this.u3e(), this.Kbe(), this.AM1(), this.Fkm(),
                    this.Nkm(), this.RefreshBubbleAndCheckTimer())
            }, this.jbe = t => {
                this.kel?.(this.Pe, t), t && this.Erg()
            }, this.A5e = () => this.uFe?.(this.Pe.Id, 1 === this.GetExtendToggle(0)
                .GetToggleState()) ?? !0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UITexture],
            [6, UE.UIItem],
            [7, UE.UISprite],
            [8, UE.UISprite],
            [9, UE.UISprite],
            [10, UE.UIItem],
            [11, UE.UISprite],
            [12, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.jbe]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .CanExecuteChange.Bind(this.A5e), this.Srg = new ActivityBubbleComponent_1.ActivityBubbleComponent(
                this.GetItem(10), this.GetSprite(11), this.GetText(12), (t, e, i) => {
                    this.SetSpriteByPath(t, e, i)
                })
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshActivityTab, this.cJs)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshActivityTab, this.cJs)
    }
    OnBeforeShow() {
        this.AddEventListener()
    }
    OnBeforeHide() {
        this.RemoveEventListener()
    }
    kot() {
        ControllerHolder_1.ControllerHolder.ActivityController.RegisterRefreshTimerDelegate(this.kOe), this
            .Mrg = !0
    }
    xHe() {
        ControllerHolder_1.ControllerHolder.ActivityController.UnregisterRefreshTimerDelegate(this.kOe), this
            .Mrg = !1
    }
    Irg() {
        return !this.Mrg && (this.kot(), !0)
    }
    Trg() {
        return !!this.Mrg && (this.xHe(), !0)
    }
    OnBeforeDestroy() {
        this.Ovt(), this.xHe()
    }
    Oqe(t, e = !1) {
        var i = t ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleState(i, e), !e && t && this.Erg()
    }
    SetToggleState(t, e = !0) {
        this.Oqe(t, e)
    }
    BindToggleClick(t) {
        this.kel = t
    }
    BindCanToggleExecuteChange(t) {
        this.uFe = t
    }
    Refresh(t, e, i) {
        try {
            this.Pe && this.Ovt(), this.Pe = t, this.K8e(t), this.Oqe(e), this.P5e(), this.u3e(), this.Kbe(),
                this.AM1(), this.Fkm(), this.Nkm(), this.RefreshBubbleAndCheckTimer()
        } catch (t) {
            ModelManager_1.ModelManager.ActivityModel.OpenActivityErrorConfirmBox(this.Pe?.Id ?? 0, this.Pe
                    ?.Type ?? 0), t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack(
                    "Activity", 37, "[Activity] 活动页签状态异常", t, ["id", this.Pe?.Id ?? 0], ["error", t.message]) :
                Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 37, "[Activity] 活动页签状态异常", ["id", this.Pe
                    ?.Id ?? 0
                ])
        }
    }
    Clear() {
        this.Trg()
    }
    P5e() {
        var t = this.Pe.GetTitle();
        this.GetText(1)
            .SetText(t.replace(/<.*?>/g, ""))
    }
    u3e() {
        this.GetText(3)
            .SetUIActive(!1), this.GetItem(4)
            .SetUIActive(!1)
    }
    Kbe() {
        var e = this.Pe.LocalConfig.TabTexture;
        const i = this.GetTexture(5);
        if (i.SetUIActive(!1), e && 0 !== e.length) {
            let t = 0;
            2 <= e.length && (s = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(), t = 0 === s ?
                0 : 1), this.SetTextureByPath(e[t], i, void 0, () => {
                i.SetUIActive(!0)
            });
            var s = this.Pe.FinishShowState;
            this.GetItem(6)
                .SetUIActive(s)
        }
    }
    AM1() {
        var t = this.Pe.LocalConfig.TabTagIcon;
        const e = this.GetSprite(7);
        var i = !!t;
        e.SetUIActive(i), i && this.SetSpriteByPath(t, e, !0, void 0, () => {
            e.GetOwner()
                .GetComponentByClass(UE.UIExtendToggleSpriteTransition.StaticClass())
                ?.SetAllStateSprite(e.GetSprite())
        })
    }
    Fkm() {
        var t = this.Pe.FinishShowState,
            e = 0 === this.Pe.TimeType;
        this.GetSprite(9)
            .SetUIActive(this.Pe.LocalConfig.IsTabEffectNotice && !t && e)
    }
    Nkm() {
        var t, e, i = this.Pe.LocalConfig.ShowTabTypeId,
            i = ConfigManager_1.ConfigManager.ActivityConfig.GetActivityTitleTags(i);
        i && (i = i.TagIcon, (t = this.GetSprite(8))
            .SetUIActive(e = !!i), e) && this.SetSpriteByPath(i, t, !0)
    }
    K8e(t) {
        RedDotController_1.RedDotController.BindRedDot("CommonActivityPage", this.GetItem(2), void 0, t.Id),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t.Id), this
            .U5e = !0
    }
    Ovt() {
        this.U5e && (RedDotController_1.RedDotController.UnBindGivenUi("CommonActivityPage", this.GetItem(2),
            this.Pe.Id), this.U5e = !1)
    }
    RefreshBubbleAndCheckTimer() {
        this.Srg.RefreshBubble(this.Pe) ? this.Irg() : this.Trg()
    }
    Erg() {
        this.Srg.CheckToUpdateBubbleClickState() && this.RefreshBubbleAndCheckTimer()
    }
    GetKey(t, e) {
        return t.Id
    }
}
exports.ActivityPageSelectContent = ActivityPageSelectContent;
//# sourceMappingURL=ActivityPageSelectContent.js.map
