"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingMainView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    BossPilingBossTabItem_1 = require("./Item/BossPilingBossTabItem"),
    BOSS_PILING_HELP_ID = 551;
class BossPilingMainView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.lqe = void 0, this.s6e = void 0, this.eGe = void 0, this
            .s4C = 0, this._fe = !0, this.bPe = void 0, this.oof = () => {
                var e = new BossPilingBossTabItem_1.BossPilingBossTabItem;
                return e.IsSelectOnCb = this.gDf, e.OnToggleStateChangeFunction = this.Yai, e
            }, this.gDf = e => this.s4C === e, this.Yai = e => {
                this.s4C = e, this.eGe.RefreshWithoutDataSync(), this.RefreshPanel()
            }, this.iGu = () => {
                UiManager_1.UiManager.OpenView("BossPilingLevelView", this.s4C)
            }, this.g3e = e => {
                ModelManager_1.ModelManager.BossPilingModel.CloseActivityView(e)
            }, this.J2i = () => {
                ModelManager_1.ModelManager.WorldMapModel.IsPlayerInBigWorldInstanceDungeon() ? this.CloseMe() :
                    ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
                    .LeaveInstanceDungeonRequest()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIItem],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UIVerticalLayout],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIText]
        ], this.BtnBindInfo = [
            [6, this.iGu]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    OnStart() {
        this.bPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), this.CNe = ModelManager_1
            .ModelManager.BossPilingModel.GetActivityData(), this.CNe.RefreshUnlockState(), this.lqe =
            new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(1)), this.lqe.SetCloseCallBack(this.J2i), this
            .lqe.SetHelpCallBack(() => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(BOSS_PILING_HELP_ID)
            });
        var e = ModelManager_1.ModelManager.BossPilingModel.CheckIsBossPiling();
        this.lqe.SetHomeBtnShowState(!e), this.s6e = new ButtonItem_1.ButtonItem(this.GetItem(5)), this.s6e
            .SetFunction(() => {
                UiManager_1.UiManager.OpenView("BossPilingTaskView")
            }), this.eGe = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(3), this.oof, this.GetItem(
                    4)
                .GetOwner()), this.s4C = this.CNe.GetFirstSelectLevel()
    }
    OnBeforeShow() {
        this.RefreshRewardBtn();
        var e = this.CNe.GetAllLevelInfo();
        this.eGe.RefreshByData(e, void 0, !0), this.RefreshPanel()
    }
    OnBeforeHide() {
        this.CNe.ClearLevelRedDot(), this.s6e.UnBindRedDot()
    }
    OnTick(e) {
        if (this._fe) {
            var i = this.eGe.GetLayoutItemList();
            let e = !1;
            for (const s of i) {
                var t = s.OnTick();
                e = e || t
            }!e && 0 < i.length && (this._fe = !1)
        }
    }
    RefreshRewardBtn() {
        this.s6e.BindRedDot("BossPilingReward");
        var e = this.CNe.GetTaskNumState();
        this.s6e.SetText(e[0] + "/" + e[1])
    }
    RefreshPanel() {
        var e, i, t = ConfigManager_1.ConfigManager.BossPilingConfig.GetLevelInfo(this.s4C);
        t && (this.bPe.PlayOrReplaySequenceByName("Switch"), e = this.CNe.GetLevelInfo(this.s4C), i = this
            .GetText(7)
            .changeColor, this.SetTextureByPath(t.Bg, this.GetTexture(0)), 0 === e.BossHp ? (this.GetText(7)
                ?.SetChangeColor(!0, i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7),
                    "BossPilingActivity_Main05")) : (this.GetText(7)
                ?.SetChangeColor(!1, i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7),
                    "BossPilingActivity_Main04", e.BossHp)))
    }
}
exports.BossPilingMainView = BossPilingMainView;
//# sourceMappingURL=BossPilingMainView.js.map
