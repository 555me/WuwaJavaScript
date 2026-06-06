"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoEnemyCharacteristicItem = exports.KurotatoEnemyBasePropertyItem = exports.KurotatoEnemyDetailBookInfoPanel = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    SmallItemGrid_1 = require("../../../Common/SmallItemGrid/SmallItemGrid"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class KurotatoEnemyDetailBookInfoPanel extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        super(), this.ParentView = t, this._Ne = void 0, this.byp = void 0, this.wyp = void 0, this.Pyp = () => {
            return new KurotatoEnemyBasePropertyItem
        }, this.Ayp = () => {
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
            [8, UE.UIText]
        ]
    }
    OnStart() {
        this._Ne = new SmallItemGrid_1.SmallItemGrid, this._Ne.Initialize(this.GetItem(0).GetOwner()), this.byp = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(4), this.Pyp), this.wyp = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(6), this.Ayp)
    }
    RefreshMonsterInfoShow(t) {
        var e;
        t && (e = {
            Data: void 0,
            Type: 4,
            IconPath: t.IconPath,
            QualityIcon: t.GetQualityPathGrid()
        }, this._Ne.ApplyPropSmallItemGrid(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t.GetRiskTypeText()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), t.GetBodyTypeText()), this.GetText(8).SetUIActive(void 0 !== t.Desc && "" !== t.Desc), t.Desc && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), t.Desc), this.byp.RefreshByData(t.BasePropertyDataList), this.wyp.RefreshByData(t.CharacteristicDataList))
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
        this.SetTextureByPath(t.IconPath, this.GetTexture(0)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.Name), this.GetText(2).SetText(t.Value.toString())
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
        this.SetSpriteByPath(t.IconPath, this.GetSprite(0), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t.Desc)
    }
}
exports.KurotatoEnemyCharacteristicItem = KurotatoEnemyCharacteristicItem;
//# sourceMappingURL=KurotatoEnemyDetailBookInfoPanel.js.map