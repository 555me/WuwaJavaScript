"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ShipTowerLevelInfoView = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    ShipTowerBurningTideItem_1 = require("./ShipTowerBurningTideItem");
class ShipTowerLevelInfoView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.MZc = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIText],
            [12, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0))
            .SetCloseCallBack(this.CloseMe.bind(this)), this.MZc = new ShipTowerBurningTideItem_1
            .ShipTowerBurningTideItem, await this.MZc.CreateThenShowByActorAsync(this.GetItem(10)
                .GetOwner())
    }
    OnBeforeShow() {
        var e = this.OpenParam;
        e && (this.EZc(), this.ryn(), this.IZc(), this.TZc(e.CurScore, e.MaxScore))
    }
    EZc() {
        var e = ModelManager_1.ModelManager.ShipTowerModel.GetCurrentStageTeamData();
        e && (this.GetText(2)
            .ShowTextNew("GhostShipMonster_Text1"), e = e.GetInstanceDungeonCfg(), this.GetText(3)
            .ShowTextNew(e.DungeonDesc))
    }
    ryn() {
        var e = ModelManager_1.ModelManager.ShipTowerModel.GetInTheBattleBuffInfo(),
            i = this.GetText(5),
            i = (LguiUtil_1.LguiUtil.SetLocalTextNew(i, e.TitleKey), this.GetText(6));
        e.SubTitleKey ? LguiUtil_1.LguiUtil.SetLocalTextNew(i, e.SubTitleKey) : i?.SetText(""), e
            .DescTitleKey && this.GetText(7)
            ?.ShowTextNew(e.DescTitleKey), 0 < e.DescInfoList.length && this.GetText(8)
            ?.ShowTextNew(e.DescInfoList[0].DescKey)
    }
    IZc() {
        var e = ModelManager_1.ModelManager.ShipTowerModel.CurSeasonCfg;
        e && (this.GetText(11)
            ?.ShowTextNew(e.HotDesc), this.GetText(12)
            ?.ShowTextNew(e.BuringTideDesc))
    }
    TZc(e, i) {
        this.MZc?.UpdateValue(e, i)
    }
}
exports.ShipTowerLevelInfoView = ShipTowerLevelInfoView;
//# sourceMappingURL=ShipTowerLevelInfoView.js.map
