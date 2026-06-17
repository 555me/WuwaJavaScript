"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.TrapDefenseResultBdUnlockItem = exports.TrapDefenseResultOrganUnlockItem = exports
    .TrapDefenseResultUnlockTab = exports.TrapDefenseShareTips = exports.TrapDefenseResultResultItem = exports
    .TrapDefenseResultContinueButton = exports.TrapDefenseResultButton = void 0;
const UE = require("ue"),
    ShareRewardById_1 = require("../../../../../Core/Define/ConfigQuery/ShareRewardById"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    TrapDefenseBuildingDevelopData_1 = require("../../Data/TrapDefenseBuildingDevelopData"),
    TrapDefenseDefine_1 = require("../../TrapDefenseDefine");
class TrapDefenseResultButton extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickCb = void 0, this.l4e = void 0, this.yXu = () => {
            this.OnClickCb && this.OnClickCb()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.yXu]
        ]
    }
    BindRedDot(e, t) {
        this.l4e = e;
        var s = this.GetItem(1);
        RedDotController_1.RedDotController.BindRedDot(e, s, void 0, t)
    }
    UnBindRedDot() {
        var e;
        this.l4e && (e = this.GetItem(1), RedDotController_1.RedDotController.UnBindGivenUi(this.l4e, e))
    }
}
exports.TrapDefenseResultButton = TrapDefenseResultButton;
class TrapDefenseResultContinueButton extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickCb = void 0, this.yXu = () => {
            this.OnClickCb && this.OnClickCb()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.yXu]
        ]
    }
    ShowText(e) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e)
    }
}
exports.TrapDefenseResultContinueButton = TrapDefenseResultContinueButton;
class TrapDefenseResultStarItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.SPe = void 0, this.Pe = void 0, this.Olc = () => {
            this.Pe.HasPlayed = !0
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.SPe
            .BindSequenceCloseEvent(this.Olc)
    }
    Refresh(e, t, s) {
        this.Pe = e, this.GetItem(0)
            ?.SetUIActive(e.IsAchieve && !(e.IsNew && !e.HasPlayed))
    }
    PlayAnim() {
        this.Pe.IsNew && !this.Pe.HasPlayed && (this.Pe.PlayDelay <= 0 ? (this.GetItem(0)
                ?.SetUIActive(!0), this.SPe?.PlayOrReplaySequenceByName("Start")) : TimerSystem_1
            .TimerSystem.Delay(() => {
                this.GetItem(0)
                    ?.SetUIActive(!0), this.SPe?.PlayOrReplaySequenceByName("Start")
            }, this.Pe.PlayDelay))
    }
}
class TrapDefenseResultResultItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.eGe = void 0, this.Pe = void 0, this.FA_ = [], this.z0d = () =>
            new TrapDefenseResultStarItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UITexture],
            [3, UE.UIHorizontalLayout],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ]
    }
    OnStart() {
        this.eGe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3), this.z0d)
    }
    Refresh(t, e, s) {
        if (this.Pe = t, this.GetItem(5)
            ?.SetUIActive(0 !== t.Type), this.GetHorizontalLayout(3)
            ?.RootUIComp.SetUIActive(0 === t.Type), 0 === t.Type) {
            if (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), TrapDefenseDefine_1.RESULT_STAR_TXT), 0 ===
                this.FA_.length)
                for (let e = 1; e <= t.Value; e++) {
                    var i = {
                        IsAchieve: e <= t.Total,
                        IsNew: e <= t.Total && e > t.History,
                        HasPlayed: !1,
                        PlayDelay: e <= t.Total && e > t.History ? this.WCd(e - t.History, t.Total - t
                            .History) : 0
                    };
                    this.FA_.push(i)
                }
            this.eGe?.RefreshByData(this.FA_, void 0, !0)
        } else LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), TrapDefenseDefine_1.RESULT_COIN_TXT), this
            .GetText(1)
            ?.SetText("" + t.Value)
    }
    PlayStarIn() {
        if (0 === this.Pe.Type)
            for (const e of this.eGe.GetLayoutItemList()) e.PlayAnim()
    }
    EndStarAnim() {
        for (const e of this.FA_) e.HasPlayed = !0
    }
    WCd(e, t) {
        return t <= 1 || e <= 1 ? 0 : 50 + Math.floor(100 * (e - 2) / (t - 2))
    }
}
exports.TrapDefenseResultResultItem = TrapDefenseResultResultItem;
class TrapDefenseShareTips extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UITexture]
        ]
    }
    OnStart() {
        var e, t = ShareRewardById_1.configShareRewardById.GetConfig(8);
        t && ([t, e] = [...t.Reward][0], t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(t)
            .IconSmall, this.GetText(1)
            ?.SetText("" + e), this.SetTextureByPath(t, this.GetTexture(2)))
    }
}
exports.TrapDefenseShareTips = TrapDefenseShareTips;
const tabTypeTxtMap = new Map([
    [0, TrapDefenseDefine_1.UNLOCK_ORGAN_TXT],
    [2, TrapDefenseDefine_1.UNLOCK_ORGAN_SHARE_TXT],
    [1, TrapDefenseDefine_1.UNLOCK_BD_TXT],
    [3, TrapDefenseDefine_1.UNLOCK_BD_SHARE_TXT]
]);
class TrapDefenseResultUnlockTab extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OrganLayout = void 0, this.BdLayout = void 0, this.IsShared = !1, this.Qqd = !
            1, this.VJc = () => new TrapDefenseResultOrganUnlockItem, this.jJc = () =>
            new TrapDefenseResultBdUnlockItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIGridLayout],
            [2, UE.UIItem],
            [3, UE.UIGridLayout],
            [4, UE.UIItem]
        ]
    }
    OnStart() {
        this.OrganLayout = new GenericLayout_1.GenericLayout(this.GetGridLayout(1), this.VJc, this.GetItem(2)
            .GetOwner()), this.BdLayout = new GenericLayout_1.GenericLayout(this.GetGridLayout(3), this.jJc,
            this.GetItem(4)
            .GetOwner())
    }
    Refresh(e, t, s) {
        var i = e.Type,
            r = tabTypeTxtMap.get(i),
            r = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), r), 0 === i || 2 === i);
        this.Qqd = 0 === i || 1 === i, this.GetGridLayout(1)
            .RootUIComp.SetUIActive(r), this.GetGridLayout(3)
            .RootUIComp.SetUIActive(!r), this.IsShared = 2 === i || 3 === i, (r ? this.OrganLayout : this
                .BdLayout)
            .RefreshByData(e.DataList, void 0, !0)
    }
    PlayUnlockAnim() {
        if (this.Qqd) {
            for (const e of this.OrganLayout.GetLayoutItemList()) e.PlayUnlockAnim();
            for (const t of this.BdLayout.GetLayoutItemList()) t.PlayUnlockAnim()
        }
    }
}
exports.TrapDefenseResultUnlockTab = TrapDefenseResultUnlockTab;
class TrapDefenseResultOrganUnlockItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0, this.OrganData = void 0, this.LevelSequencePlayer = void 0,
            this.jYe = () => {
                0 === this.Data.Type && UiManager_1.UiManager.OpenView("TrapDefenseBuildingMachineInfoView",
                    this.OrganData)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.jYe]
        ]
    }
    OnStart() {
        this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(3))
    }
    Refresh(e, t, s) {
        var i;
        0 !== (this.Data = e)
            .Type && 2 !== e.Type || (this.OrganData && this.OrganData.Id === e.Id || (i = ModelManager_1
                    .ModelManager.TrapDefenseModel.DecomposeMachineId(e.Id), this.OrganData =
                    TrapDefenseBuildingDevelopData_1.TrapDefenseBuildingDevelopItemData.Create(e.Id, i
                        .MachineType)), this.GetItem(2)
                ?.SetUIActive(!!e.IsFinish), this.GetItem(3)
                ?.SetUIActive(!0 === e.IsNewUnlock), this.SetTextureByPath(this.OrganData.GetIconPath(), this
                    .GetTexture(1)), this.Data.IsNewUnlock = void 0)
    }
    PlayUnlockAnim() {
        0 === this.Data.Type && this.LevelSequencePlayer.PlayOrReplaySequenceByName("Unlock")
    }
}
exports.TrapDefenseResultOrganUnlockItem = TrapDefenseResultOrganUnlockItem;
class TrapDefenseResultBdUnlockItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0, this.OrganData = void 0, this.LevelSequencePlayer = void 0,
            this.jYe = () => {
                0 !== this.Data.Type && UiManager_1.UiManager.OpenView("TrapDefenseBuildingGangsInfoView", this
                    .Data.Id)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UITexture],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.jYe]
        ]
    }
    OnStart() {
        this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(8))
    }
    Refresh(e, t, s) {
        var i, r;
        0 !== (this.Data = e)
            .Type && 2 !== e.Type && (i = ModelManager_1.ModelManager.TrapDefenseModel.RougeModeData.BdDataMap
                .get(e.Id), r = !!e.NeedUnlockBar, this.SetTextureByPath(i.Config.Icon, this.GetTexture(5)),
                this.GetText(6)
                ?.SetUIActive(r || !0 === e.ForShare), this.GetItem(7)
                ?.SetUIActive(!!e.IsFinish), this.GetItem(8)
                ?.SetUIActive(!0 === e.IsNewUnlock), this.Data.IsNewUnlock = void 0, r ? i && this.x_t(i) : (
                    this.ild(!1), this.rld(!1), i && !0 === e.ForShare && (r = i.GetCurrentActiveProgressNum(),
                        this.GetText(6)
                        ?.SetText("" + r))))
    }
    x_t(e) {
        var t = e.GetCurrentActiveProgressNum(),
            s = e.GetSumProgressForStageMode(),
            e = e.GetCurActiveQualityPool(),
            i = 0 === s ? 0 : t / s;
        switch (this.Data.ForShare ? this.GetText(6)
            ?.SetText("" + t) : this.GetText(6)
            ?.SetText(t + "/" + s), e) {
            case 5:
                this.ild(!0, i);
                break;
            case 4:
                this.rld(!0, i, !1);
                break;
            default:
                this.rld(!0, i, !0)
        }
    }
    ild(e, t) {
        var s = this.GetSprite(1);
        this.GetSprite(4)
            ?.SetUIActive(e), s?.SetUIActive(e), t && s?.SetFillAmount(t)
    }
    rld(e, t, s) {
        var i = this.GetSprite(2);
        this.GetSprite(3)
            ?.SetUIActive(e), i?.SetUIActive(e), s && i?.SetChangeColor(s, i.changeColor), t && i
            ?.SetFillAmount(t)
    }
    PlayUnlockAnim() {
        1 === this.Data.Type && this.LevelSequencePlayer.PlayOrReplaySequenceByName("Unlock")
    }
}
exports.TrapDefenseResultBdUnlockItem = TrapDefenseResultBdUnlockItem;
//# sourceMappingURL=TrapDefenseResultItem.js.map
