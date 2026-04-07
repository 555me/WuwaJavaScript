"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingMainView = void 0;
const UE = require("ue"),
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
        super(...arguments), this.CNe = void 0, this.lqe = void 0, this.s6e = void 0, this.eGe = void 0, this.VqC = 0, this._fe = !0, this.bPe = void 0, this.oof = () => {
            var i = new BossPilingBossTabItem_1.BossPilingBossTabItem;
            return i.IsSelectOnCb = this.gDf, i.OnToggleStateChangeFunction = this.Yai, i
        }, this.gDf = i => this.VqC === i, this.Yai = i => {
            this.VqC = i, this.eGe.RefreshWithoutDataSync(), this.RefreshPanel()
        }, this.iGu = () => {
            UiManager_1.UiManager.OpenView("BossPilingLevelView", this.VqC)
        }, this.J2i = () => {
            ModelManager_1.ModelManager.WorldMapModel.IsPlayerInBigWorldInstanceDungeon() ? this.CloseMe() : ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeonRequest()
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
    OnStart() {
        this.bPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), this.CNe = ModelManager_1.ModelManager.BossPilingModel.GetActivityData(), this.CNe.RefreshUnlockState(), this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(1)), this.lqe.SetCloseCallBack(this.J2i), this.lqe.SetHelpCallBack(() => {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(BOSS_PILING_HELP_ID)
        }), this.s6e = new ButtonItem_1.ButtonItem(this.GetItem(5)), this.s6e.SetFunction(() => {
            UiManager_1.UiManager.OpenView("BossPilingTaskView")
        }), this.eGe = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(3), this.oof, this.GetItem(4).GetOwner()), this.VqC = this.CNe.GetFirstSelectLevel()
    }
    OnBeforeShow() {
        this.RefreshRewardBtn();
        var i = this.CNe.GetAllLevelInfo();
        this.eGe.RefreshByData(i, void 0, !0), this.RefreshPanel()
    }
    OnBeforeHide() {
        this.CNe.ClearLevelRedDot(), this.s6e.UnBindRedDot()
    }
    OnTick(i) {
        if (this._fe) {
            var e = this.eGe.GetLayoutItemList();
            let i = !1;
            for (const s of e) {
                var t = s.OnTick();
                i = i || t
            }!i && 0 < e.length && (this._fe = !1)
        }
    }
    RefreshRewardBtn() {
        this.s6e.BindRedDot("BossPilingReward");
        var i = this.CNe.GetTaskNumState();
        this.s6e.SetText(i[0] + "/" + i[1])
    }
    RefreshPanel() {
        var i, e, t = ConfigManager_1.ConfigManager.BossPilingConfig.GetLevelInfo(this.VqC);
        t && (this.bPe.PlayOrReplaySequenceByName("Switch"), i = this.CNe.GetLevelInfo(this.VqC), e = this.GetText(7).changeColor, this.SetTextureByPath(t.Bg, this.GetTexture(0)), 0 === i.BossHp ? (this.GetText(7)?.SetChangeColor(!0, e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), "BossPilingActivity_Main05")) : (this.GetText(7)?.SetChangeColor(!1, e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), "BossPilingActivity_Main04", i.BossHp)))
    }
}
exports.BossPilingMainView = BossPilingMainView;
//# sourceMappingURL=BossPilingMainView.js.map