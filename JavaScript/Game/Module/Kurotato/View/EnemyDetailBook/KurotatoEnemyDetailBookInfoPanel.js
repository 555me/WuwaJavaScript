"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.KurotatoEnemyCharacteristicItem = exports.KurotatoEnemyBasePropertyItem = exports
    .KurotatoEnemyDetailBookInfoPanel = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    SmallItemGrid_1 = require("../../../Common/SmallItemGrid/SmallItemGrid"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class KurotatoEnemyDetailBookInfoPanel extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        super(), this.ParentView = t, this._Ne = void 0, this.CMp = void 0, this.pMp = void 0, this.SPe =
            void 0, this.vMp = () => {
                return new KurotatoEnemyBasePropertyItem
            }, this.yMp = () => {
                return new KurotatoEnemyCharacteristicItem
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIVerticalLayout],
            [5, UE.UIItem],
            [6, UE.UIVerticalLayout],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIItem]
        ]
    }
    OnStart() {
        this._Ne = new SmallItemGrid_1.SmallItemGrid, this._Ne.Initialize(this.GetItem(0)
                .GetOwner()), this.CMp = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(4), this.vMp),
            this.pMp = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(6), this.yMp), this.SPe =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    RefreshMonsterInfoShow(t) {
        var e;
        t && (this.SPe?.StopSequenceByKey("Select", !1, !0), this.SPe?.PlayLevelSequenceByName("Select"), e = {
                Data: void 0,
                Type: 4,
                IconPath: t.IconPath,
                QualityIcon: t.GetQualityPathGrid()
            }, this._Ne.ApplyPropSmallItemGrid(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t
                .Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t.GetRiskTypeText()),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), t.GetBodyTypeText()), this.GetText(8)
            .SetUIActive(void 0 !== t.Desc && "" !== t.Desc), t.Desc && LguiUtil_1.LguiUtil.SetLocalTextNew(
                this.GetText(8), t.Desc), this.CMp.RefreshByData(t.BasePropertyDataList), this.pMp
            .RefreshByData(t.CharacteristicDataList), this.GetItem(9)
            .SetUIActive(0 < t.CharacteristicDataList.length))
    }
}
exports.KurotatoEnemyDetailBookInfoPanel = KurotatoEnemyDetailBookInfoPanel;
class KurotatoEnemyBasePropertyItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText]
        ]
    }
    Refresh(t) {
        this.SetTextureByPath(t.IconPath, this.GetTexture(0)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
                1), t.Name), this.GetText(2)
            .SetText(t.Value.toString())
    }
}
exports.KurotatoEnemyBasePropertyItem = KurotatoEnemyBasePropertyItem;
class KurotatoEnemyCharacteristicItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIText]
        ]
    }
    Refresh(t) {
        this.SetSpriteByPath(t.IconPath, this.GetSprite(0), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this
            .GetText(1), t.Title), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t.Desc)
    }
}
exports.KurotatoEnemyCharacteristicItem = KurotatoEnemyCharacteristicItem;
//# sourceMappingURL=KurotatoEnemyDetailBookInfoPanel.js.map
