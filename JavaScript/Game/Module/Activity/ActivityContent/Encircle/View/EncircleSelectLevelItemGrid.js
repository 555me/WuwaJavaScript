"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.EncircleSelectLevelItemGrid = void 0;
const UE = require("ue"),
    TickSystem_1 = require("../../../../../../Core/Tick/TickSystem"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ActivityEncircleController_1 = require("../ActivityEncircleController"),
    NORMAL_COLOR = "FFFFFF",
    LOCK_COLOR = "C2D1DD";
class EncircleSelectLevelItemGrid extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.m_i = void 0, this.Xy = 0, this.jFe = !1, this.n5g = !1, this.sKe =
            TickSystem_1.TickSystem.InvalidId, this.cVg = void 0, this.FTg = i => {
                this.m_i && this.RefreshView(this.m_i)
            }, this.Qbg = () => {
                var i;
                if (this.jFe) return this.n5g ? (i = {
                    GroupId: this.m_i.GroupId
                }, void UiManager_1.UiManager.OpenView("EncircleLevelDetailView", i)) : (i =
                    ConfigManager_1.ConfigManager.ActivityEncircleConfig.GetEncircleChallengeConfig(this
                        .cVg.Challenges[0]), (i = ConfigManager_1.ConfigManager.ActivityEncircleConfig
                        .GetEncircleChallengeConfig(i.PreId)) ? (i = i.LevelTitle, i = ConfigManager_1
                        .ConfigManager.TextConfig.GetMultiTextByKey(i, i), void ControllerHolder_1
                        .ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                            "Encirle_DifficultyLockTips_Text", i)) : void 0);
                ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                    "Encirle_LevelLockTips_Text")
            }, this.RefreshTimeTick = i => {
                this.Kbg()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIArtText],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.Qbg]
        ]
    }
    J$l() {
        this.sKe = TickSystem_1.TickSystem.Add(this.RefreshTimeTick, "EncircleSelectLevelItemGrid", 0, !0,
                void 0, !0)
            .Id, this.sKe !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Pause(this.sKe)
    }
    OnStart() {
        this.J$l(), this.AddEventListener()
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.EncircleDataUpdate, this.FTg)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EncircleDataUpdate, this.FTg)
    }
    OnBeforeShow() {
        this.sKe !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Resume(this.sKe)
    }
    RefreshView(i) {
        this.m_i = i, this.cVg = ConfigManager_1.ConfigManager.ActivityEncircleConfig.GetEncircleGroup(this.m_i
            .GroupId), this.Kbg(), this.Pqe(), this.wbg(), this._Ge()
    }
    Kbg() {
        var i = ActivityEncircleController_1.ActivityEncircleController.GetEncircleData();
        i && (this.jFe = i.CheckChallengeIsOpen(this.cVg.Challenges[0]), this.n5g = i.CheckPreChallengeComplete(
                this.cVg.Challenges[0]), this.GetItem(1)
            ?.SetUIActive(this.jFe && this.n5g), this.GetItem(2)
            ?.SetUIActive(!this.jFe || !this.n5g), this.GetItem(5)
            ?.SetUIActive(!this.jFe), this.GetSprite(11)
            ?.SetUIActive(this.jFe), this.jFe || this.GetText(6)
            ?.SetText(i.GetUnlockDesc(this.cVg.Challenges[0])), this.jFe && this.n5g ? (this.GetText(4)
                ?.SetColor(UE.Color.FromHex(NORMAL_COLOR)), this.GetSprite(11)
                ?.SetColor(UE.Color.FromHex(NORMAL_COLOR))) : (this.GetText(4)
                ?.SetColor(UE.Color.FromHex(LOCK_COLOR)), this.GetSprite(11)
                ?.SetColor(UE.Color.FromHex(LOCK_COLOR))))
    }
    _Ge() {
        var i = ActivityEncircleController_1.ActivityEncircleController.GetEncircleData();
        i && (i = i.CheckGroupRedPointShow(this.cVg.Id), this.GetItem(10)
            ?.SetUIActive(i))
    }
    Pqe() {
        this.GetArtText(3)
            ?.SetText((this.Xy + 1)
                .toString()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), this.cVg.LevelTitle)
    }
    wbg() {
        var i, t = ActivityEncircleController_1.ActivityEncircleController.GetEncircleData();
        t && (i = t.CheckChallengeComplete(this.cVg.Challenges[0]), this.GetItem(7)
            ?.SetUIActive(i), i = t.CheckChallengeComplete(this.cVg.Challenges[1]), this.GetItem(8)
            ?.SetUIActive(i), this.GetItem(9)
            ?.SetUIActive(i))
    }
    SetIndex(i) {
        this.Xy = i
    }
    OnAfterHide() {
        this.sKe !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Pause(this.sKe)
    }
    OnBeforeDestroy() {
        this.sKe !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.sKe), this.sKe =
            TickSystem_1.TickSystem.InvalidId), this.RemoveEventListener()
    }
}
exports.EncircleSelectLevelItemGrid = EncircleSelectLevelItemGrid;
//# sourceMappingURL=EncircleSelectLevelItemGrid.js.map
