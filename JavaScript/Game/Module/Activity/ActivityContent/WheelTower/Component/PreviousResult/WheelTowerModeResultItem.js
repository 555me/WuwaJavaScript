"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerModeResultItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    WheelTowerResultTeamItem_1 = require("./WheelTowerResultTeamItem"),
    NORMAL_TITLE_ICON =
    "/Game/Aki/UI/UIResources/UiActivity/Image/Activity32/MowingTower/BattleResults/T_BattleResultsIconNormal.T_BattleResultsIconNormal",
    ENDLESS_TITLE_ICON =
    "/Game/Aki/UI/UIResources/UiActivity/Image/Activity32/MowingTower/BattleResults/T_BattleResultsIconEndless.T_BattleResultsIconEndless",
    NORMAL_TITLE_DECORATION =
    "/Game/Aki/UI/UIEditor/UiActivity/Image/Activity32/MowingTower/Common/T_CommonTitleNormal.T_CommonTitleNormal",
    ENDLESS_TITLE_DECORATION =
    "/Game/Aki/UI/UIEditor/UiActivity/Image/Activity32/MowingTower/Common/T_CommonTitleEndless.T_CommonTitleEndless";
class WheelTowerModeResultItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.jSn = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UITexture],
            [3, UE.UISprite],
            [4, UE.UIText],
            [5, UE.UISprite],
            [6, UE.UISprite],
            [7, UE.UISprite],
            [8, UE.UISprite],
            [9, UE.UITexture],
            [10, UE.UITexture],
            [11, UE.UIVerticalLayout]
        ]
    }
    OnStart() {
        this.jSn = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(11), () =>
            new WheelTowerResultTeamItem_1.WheelTowerResultTeamItem, void 0, !0)
    }
    async RefreshAsync(e, t, i) {
        var o = 1 === ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e.gG_)
            .Diff,
            s = o ? "WheelTowerModeTitle_Endless" : "WheelTowerModeTitle_Normal",
            r = this.GetText(1),
            s = (LguiUtil_1.LguiUtil.SetLocalTextNew(r, s), r?.SetChangeColor(o, r.changeColor), o ?
                ENDLESS_TITLE_ICON : NORMAL_TITLE_ICON),
            r = (this.SetTextureByPath(s, this.GetTexture(0)), o ? ENDLESS_TITLE_DECORATION :
                NORMAL_TITLE_DECORATION);
        this.SetTextureByPath(r, this.GetTexture(2)), this.GetSprite(3)
            ?.SetChangeColor(o, this.GetSprite(3)
                .changeColor);
        let a = 0;
        e.mmC.forEach(e => {
                a += e.SMs
            }), this.GetText(4)
            ?.SetText(a.toString());
        s = ModelManager_1.ModelManager.WheelTowerModel.GetTotalScoreLevel(a, o, e.gG_), r = ConfigManager_1
            .ConfigManager.WheelTowerConfig.GetScoreLevelConfigById(s);
        this.SetTextureByPath(r.Icon, this.GetTexture(10)), this.GetTexture(9)
            ?.SetColor(UE.Color.FromHex(r.BgColor)), this.GetSprite(5)
            ?.SetColor(UE.Color.FromHex(r.SquareColor)), this.GetSprite(6)
            ?.SetColor(UE.Color.FromHex(r.SquareColor)), this.GetSprite(7)
            ?.SetColor(UE.Color.FromHex(r.SquareColor)), this.GetSprite(8)
            ?.SetColor(UE.Color.FromHex(r.SquareColor)), await this.jSn.RefreshByDataAsync(e.mmC)
    }
}
exports.WheelTowerModeResultItem = WheelTowerModeResultItem;
//# sourceMappingURL=WheelTowerModeResultItem.js.map
