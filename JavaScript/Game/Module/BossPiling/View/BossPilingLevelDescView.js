"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingLevelDescView = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    ShipTowerMonsterInfoItem_1 = require("../../ShipTower/View/ShipTowerMonsterInfoItem"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout");
class BossPilingLevelDescView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.LevelInfo = [], this.IsFirst = !0, this.CaptionItem = void 0, this.Layout = void 0, this.LevelSequence = void 0, this.OqC = () => {
            this.IsFirst = !0, this.RefreshPanel()
        }, this.GqC = () => {
            this.IsFirst = !1, this.RefreshPanel()
        }, this.Bqe = () => new ShipTowerMonsterInfoItem_1.ShipTowerMonsterInfoItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIExtendToggle],
            [2, UE.UIExtendToggle],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIGridLayout]
        ], this.BtnBindInfo = [
            [1, this.OqC],
            [2, this.GqC]
        ]
    }
    OnStart() {
        this.LevelSequence = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem());
        var e = this.OpenParam;
        this.IsFirst = e.IsFirst, this.LevelInfo = e.LevelList, this.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.CaptionItem.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.CaptionItem.SetHelpBtnActive(!1), this.Layout = new GenericLayout_1.GenericLayout(this.GetGridLayout(5), this.Bqe), (this.IsFirst ? this.GetExtendToggle(1) : this.GetExtendToggle(2))?.SetToggleState(1), this.RefreshPanel()
    }
    RefreshPanel() {
        this.LevelSequence.PlayOrReplaySequenceByName("Switch");
        var e = this.IsFirst ? this.LevelInfo[0] : this.LevelInfo[1],
            i = StringUtils_1.StringUtils.IsBlank(e.MonsterDesc) ? "BossPilingActivity_DungeonDetail17" : e.MonsterDesc,
            i = (this.GetText(3)?.ShowTextNew(i), StringUtils_1.StringUtils.IsBlank(e.LevelDesc) ? "BossPilingActivity_DungeonDetail17" : e.LevelDesc);
        this.GetText(4)?.ShowTextNew(i), this.RefreshLayout()
    }
    RefreshLayout() {
        var e = this.IsFirst ? this.LevelInfo[0] : this.LevelInfo[1],
            i = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e.LevelId),
            t = [],
            s = ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel,
            r = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetRecommendLevel(e.LevelId, s);
        for (const o of i.MonsterPreview) {
            var n = ConfigManager_1.ConfigManager.MonsterInfoConfig.GetMonsterInfoConfig(o),
                n = {
                    Title: n.Name ?? "",
                    Level: r,
                    MonsterIcon: n.Icon,
                    ElementList: n?.ElementIdArray ?? []
                };
            t.push(n)
        }
        this.Layout.RefreshByData(t, void 0, !0)
    }
}
exports.BossPilingLevelDescView = BossPilingLevelDescView;
//# sourceMappingURL=BossPilingLevelDescView.js.map