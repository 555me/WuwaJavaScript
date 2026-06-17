"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.KurotatoCollectBtn = exports.KurotatoStageEntranceEndlessLock = exports.KurotatoStageEntranceEndless =
    exports.KurotatoStageEntrance = exports.KurotatoMainView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    KurotatoRewardButton_1 = require("./KurotatoRewardButton");
class KurotatoMainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.uqp = void 0, this.cqp = void 0, this.dqp = void 0, this
            .gqp = void 0, this.d_0 = void 0, this.sKd = void 0, this.ActivityBaseData = void 0, this.TDe =
            void 0, this.Un_ = () => {
                this.S60(), this.DwC()
            }, this.wNe = t => {
                this.ActivityBaseData.Id === t && this.RefreshMainView()
            }, this.RefreshMainView = () => {
                var t, e;
                this.dqp?.RefreshView(), this.sKd?.RefreshView(), this.ActivityBaseData && ([t, e] = this
                    .ActivityBaseData.GetNormalRewardProgress(), [t, e] = (this.uqp?.SetProgressNumText(t,
                        e), this.ActivityBaseData.GetLimitedTimeRewardProgress()), this.cqp
                    ?.SetProgressNumText(t, e), this.S60())
            }, this.lqp = () => {
                UiManager_1.UiManager.OpenView("KurotatoNormalRewardView")
            }, this.fqp = () => {
                UiManager_1.UiManager.OpenView("KurotatoLimitedTimeRewardView")
            }, this.Cqp = () => {
                var t = {
                    LevelMode: 1,
                    LevelId: this.ActivityBaseData.GetLatestUnfinishedLevelId(1)
                };
                UiManager_1.UiManager.OpenView("KurotatoLevelSelectView", t)
            }, this.vqp = () => {
                UiManager_1.UiManager.OpenView("KurotatoLevelSelectView", {
                    LevelMode: 3,
                    LevelId: 0
                })
            }, this.yqp = () => {
                UiManager_1.UiManager.OpenView("KurotatoHandBookView")
            }, this.lPe = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [5, UE.UIItem],
            [4, UE.UIItem],
            [6, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.uqp = new KurotatoRewardButton_1
            .KurotatoNormalRewardButton, this.cqp = new KurotatoRewardButton_1.KurotatoLimitTimeRewardButton,
            this.uqp.ClickCallback = this.lqp, this.cqp.ClickCallback = this.fqp, this.dqp =
            new KurotatoStageEntrance, this.gqp = new KurotatoStageEntranceEndless, this.d_0 =
            new KurotatoStageEntranceEndlessLock, this.sKd = new KurotatoCollectBtn, this.dqp.ClickCallback =
            this.Cqp, this.gqp.ClickCallback = this.vqp, this.sKd.ClickCallback = this.yqp;
        var t = [];
        t.push(this.lqe.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())), t.push(this.uqp.CreateThenShowByActorAsync(this.GetItem(5)
                .GetOwner())), t.push(this.cqp.CreateThenShowByActorAsync(this.GetItem(4)
                .GetOwner())), t.push(this.dqp.CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner())), t.push(this.gqp.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner())), t.push(this.d_0.CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner())), t.push(this.sKd.CreateThenShowByActorAsync(this.GetItem(6)
                .GetOwner())), await Promise.all(t), this.ActivityBaseData = ActivityControllerHolder_1
            .ActivityControllerHolder.KurotatoActivityController.GetActivityData(), this.lqe.SetCloseCallBack(
                this.lPe), this.uqp.SetLimitTimeTextShow(!1), this.dqp?.InitView(1), this.gqp?.InitView(3)
    }
    OnBeforeShow() {
        this.RefreshMainView(), this.uqp?.BindRedDot(), this.cqp?.BindRedDot(), this.jm(), this.TDe =
            TimerSystem_1.GameplayTimerSystem.Forever(this.Un_, 1e3)
    }
    OnBeforeHide() {
        this.uqp?.UnBindRedDot(), this.cqp?.UnBindRedDot(), this.jm()
    }
    jm() {
        void 0 !== this.TDe && (TimerSystem_1.GameplayTimerSystem.Remove(this.TDe), this.TDe = void 0)
    }
    S60() {
        var t = this.ActivityBaseData.IsStageEntranceUnLock(3);
        this.GetItem(2)
            .SetUIActive(t), this.GetItem(3)
            .SetUIActive(!t), (t ? this.gqp : this.d_0)
            ?.RefreshView()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    DwC() {
        var t = this.ActivityBaseData.CheckIfInLimitTime(),
            t = (this.GetItem(4)
                .SetUIActive(t), ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(this
                    .ActivityBaseData.EndRewardTime, "{0}"));
        this.cqp.SetLimitTimeText(t ?? "")
    }
}
exports.KurotatoMainView = KurotatoMainView;
class KurotatoStageEntrance extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.LevelMode = 1, this.ClickCallback = void 0, this.Sqp = () => {
            this.ClickCallback?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UISprite],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Sqp]
        ]
    }
    InitView(t) {
        this.LevelMode = t, this.RefreshView()
    }
    RefreshView() {
        var t = ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelGroupConfig(this.LevelMode),
            t = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), t.Name), ActivityControllerHolder_1
                .ActivityControllerHolder.KurotatoActivityController.GetActivityData()),
            [e, i] = t.GetLevelProgressByLevelGroup(this.LevelMode),
            i = (this.GetText(3)
                .SetText(e.toString()), this.GetText(4)
                .SetText("/" + i.toString()), this.GetItem(1)
                .SetUIActive(e < i), this.GetItem(2)
                .SetUIActive(i <= e), this.GetSprite(6)
                .SetUIActive(i <= e), t.IsStageEntranceRedDot(this.LevelMode));
        this.GetItem(7)
            .SetUIActive(i)
    }
}
exports.KurotatoStageEntrance = KurotatoStageEntrance;
class KurotatoStageEntranceEndless extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.LevelMode = 3, this.ClickCallback = void 0, this.Sqp = () => {
            this.ClickCallback?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Sqp]
        ]
    }
    InitView(t) {
        this.LevelMode = t, this.RefreshView()
    }
    RefreshView() {
        var t = ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelGroupConfig(this.LevelMode),
            t = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t.Name), ActivityControllerHolder_1
                .ActivityControllerHolder.KurotatoActivityController.GetActivityData()),
            e = t.GetCurrentEndlessModeWave(),
            e = t.GetCurrentScoreLevelIcon(e),
            i = this.GetTexture(1),
            s = "" !== e,
            s = (i.SetUIActive(s), s && this.SetTextureByPath(e, i), t.IsStageEntranceRedDot(this.LevelMode));
        this.GetItem(3)
            .SetUIActive(s)
    }
}
exports.KurotatoStageEntranceEndless = KurotatoStageEntranceEndless;
class KurotatoStageEntranceEndlessLock extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    RefreshView() {
        var t, e, i = ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelGroupConfig(3)
            .LevelId;
        i && (e = (t = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController
                .GetActivityData())
            .GetKurotatoLevelData(i)) && (e.IsReachUnlockTime() ? (e = ConfigManager_1.ConfigManager
            .KurotatoConfig.GetLevelConfig(i), i = ConfigManager_1.ConfigManager.KurotatoConfig
            .GetLevelConfig(e.PerId), e = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(i
                .Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1),
                "Kurotato_Level_Select_UnlockTip", e)) : (i = MultiTextLang_1.configMultiTextLang
            .GetLocalTextNew("Kurotato_Level_Select_UnlockTip2"), e = t.GetEndlessLevelUnlockTime(), t =
            ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(e, i), this.GetText(1)
            .SetText(t)))
    }
}
exports.KurotatoStageEntranceEndlessLock = KurotatoStageEntranceEndlessLock;
class KurotatoCollectBtn extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ClickCallback = void 0, this.Sqp = () => {
            this.ClickCallback?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Sqp]
        ]
    }
    RefreshView() {
        var t = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController
        .GetActivityData(),
            [e, i] = t.GetRoleUnlockNum(),
            [s, r] = t.GetItemUnlockNum(),
            [o, n] = t.GetWeaponUnlockNum(),
            e = e + s + o,
            s = i + r + n,
            o = (this.GetText(1)
                ?.SetText(e.toString() + "/" + s.toString()), t.IsRoleHasRedDot() || t
            .IsKurotatoItemHasRedDot() || t.IsKurotatoWeaponHasRedDot());
        this.GetItem(2)
            .SetUIActive(o)
    }
}
exports.KurotatoCollectBtn = KurotatoCollectBtn;
//# sourceMappingURL=KurotatoMainView.js.map
