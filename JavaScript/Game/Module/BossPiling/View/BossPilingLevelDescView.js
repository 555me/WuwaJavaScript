"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingLevelDescView = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    ShipTowerMonsterInfoItem_1 = require("../../ShipTower/View/ShipTowerMonsterInfoItem"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout");
class BossPilingLevelDescView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.LevelInfo = [], this.IsFirst = !0, this.CaptionItem = void 0, this.Layout =
            void 0, this.LevelSequence = void 0, this.i4C = () => {
                this.IsFirst = !0, this.RefreshPanel()
            }, this.r4C = () => {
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
            [1, this.i4C],
            [2, this.r4C]
        ]
    }
    OnStart() {
        this.LevelSequence = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem());
        var i = this.OpenParam;
        this.IsFirst = i.IsFirst, this.LevelInfo = i.LevelList, this.CaptionItem = new PopupCaptionItem_1
            .PopupCaptionItem(this.GetItem(0)), this.CaptionItem.SetCloseCallBack(() => {
                this.CloseMe()
            }), this.CaptionItem.SetHelpBtnActive(!1), this.Layout = new GenericLayout_1.GenericLayout(this
                .GetGridLayout(5), this.Bqe), (this.IsFirst ? this.GetExtendToggle(1) : this.GetExtendToggle(2))
            ?.SetToggleState(1), this.RefreshPanel()
    }
    RefreshPanel() {
        this.LevelSequence.PlayOrReplaySequenceByName("Switch");
        var i = this.IsFirst ? this.LevelInfo[0] : this.LevelInfo[1],
            e = StringUtils_1.StringUtils.IsBlank(i.MonsterDesc) ? "BossPilingActivity_DungeonDetail17" : i
            .MonsterDesc,
            e = (this.GetText(3)
                ?.ShowTextNew(e), StringUtils_1.StringUtils.IsBlank(i.LevelDesc) ?
                "BossPilingActivity_DungeonDetail17" : i.LevelDesc);
        this.GetText(4)
            ?.ShowTextNew(e), this.RefreshLayout()
    }
    RefreshLayout() {
        var i = this.IsFirst ? this.LevelInfo[0] : this.LevelInfo[1],
            e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(i.LevelId),
            t = [];
        for (const r of e.MonsterPreview) {
            var s = ConfigManager_1.ConfigManager.MonsterInfoConfig.GetMonsterInfoConfig(r),
                s = {
                    Title: s.Name ?? "",
                    Level: e.EntityLevel,
                    MonsterIcon: s.Icon,
                    ElementList: s?.ElementIdArray ?? []
                };
            t.push(s)
        }
        this.Layout.RefreshByData(t, void 0, !0)
    }
}
exports.BossPilingLevelDescView = BossPilingLevelDescView;
//# sourceMappingURL=BossPilingLevelDescView.js.map
