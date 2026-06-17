"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoEnemyDetailBookGridItem = exports.KurotatoEnemyDetailBookBigItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    LoopScrollMediumItemGrid_1 = require("../../../Common/MediumItemGrid/LoopScrollMediumItemGrid"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    KurotatoDefine_1 = require("../../KurotatoDefine");
class KurotatoEnemyDetailBookBigItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.ypt = [], this._Fd = !1, this.Layout = void 0, this
            .CanGridItemExecuteChangeCb = void 0, this.W2e = () => {
                var t = new KurotatoEnemyDetailBookGridItem;
                return t.OnItemClickCallback = this.ywf, t
            }, this.ywf = t => {
                var e = this.Pe.CurSelectedGridItemData;
                this.Pe.CurSelectedGridItemData = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .KurotatoEnemyDetailBookGridItemClick, t), e && (t = this.ypt.indexOf(e), this.Layout
                    .GetLayoutItemByIndex(t)
                    ?.OnDeselected(!1))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UISprite],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIGridLayout],
            [9, UE.UIItem]
        ]
    }
    OnStart() {
        this.Layout = new GenericLayout_1.GenericLayout(this.GetGridLayout(8), this.W2e)
    }
    GetChildRefreshed() {
        return this._Fd
    }
    Refresh(t, e, i) {
        this.Layout || (this.Layout = new GenericLayout_1.GenericLayout(this.GetGridLayout(8), this.W2e)), this
            .ypt = t.GetMonsterGridItemDataList(), this.Layout.RefreshByData(this.ypt, () => {
                switch (this.Layout.GetLayoutItemList()
                    .forEach(t => {
                        t.GetRootItem()
                            ?.SetAlpha(KurotatoDefine_1.NOT_FINISH_ALPHA)
                    }), t.TabAllOrWave) {
                    case 0:
                        this.SMp(t);
                        break;
                    case 1:
                        this.MMp(t)
                }
            }, !0);
        var s = 0 === t.TabAllOrWave;
        this.GetItem(1)
            .SetUIActive(s), this.GetText(3)
            .SetUIActive(!s), this.GetItem(5)
            .SetUIActive(!1), this.GetItem(7)
            .SetUIActive(!1), this.GetItem(6)
            .SetUIActive(!1), this.GetItem(0)
            .SetAlpha(KurotatoDefine_1.NOT_FINISH_ALPHA)
    }
    SMp(t) {
        this.Pe = t;
        var e, t = ConfigManager_1.ConfigManager.KurotatoConfig.GetMonsterRiskConfig(this.Pe.RiskType);
        t && (e = t.Icon, t = t.Name, this.SetSpriteByPath(e, this.GetSprite(2), !1), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(4), t))
    }
    MMp(t) {
        this.Pe = t, this.GetText(3)
            .SetText(this.Pe.ThisWave.toString()
                .padStart(2, "0")), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "Survivor_Wave"), this
            .GetItem(5)
            .SetUIActive(this.Pe.IsHighDiff);
        let e = !1;
        switch (this.Pe.WaveStatus) {
            case 0:
                this.GetItem(6)
                    .SetUIActive(!0), this.Layout.GetLayoutItemList()
                    .forEach(t => {
                        t.GetRootItem()
                            ?.SetAlpha(KurotatoDefine_1.FINISH_ALPHA)
                    }), e = !1;
                break;
            case -1:
                e = !0, this.GetItem(7)
                    .SetUIActive(!0);
                break;
            case 1:
                e = !1
        }
        this.GetText(3)
            .SetChangeColor(e, this.GetText(3)
                .changeColor), this.GetText(4)
            .SetChangeColor(e, this.GetText(4)
                .changeColor)
    }
    CheckSelectedStateIsInBigItem(t) {
        this.Layout.DeselectCurrentGridProxy();
        t = this.ypt.indexOf(t);
        this.Layout?.SelectGridProxy(t)
    }
}
exports.KurotatoEnemyDetailBookBigItem = KurotatoEnemyDetailBookBigItem;
class KurotatoEnemyDetailBookGridItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    constructor() {
        super(...arguments), this.Data = void 0, this.OnItemClickCallback = void 0, this.CanExecuteChangeCb =
            void 0
    }
    OnRefresh(t, e, i) {
        this.Data = t, this.SetSelected(e, !0), this.UpdateView()
    }
    UpdateView() {
        var t = {
            Type: 4,
            IconPath: this.Data.IconPath,
            QualityIcon: this.Data.GetQualityPathGrid(),
            TagPathList: this.Data.GetGridTagPathList(),
            RightTopValue: 1 < this.Data.CountNum ? "×" + this.Data.CountNum : "",
            Data: this.Data
        };
        this.Apply(t)
    }
    OnExtendToggleClicked() {
        this.OnItemClickCallback?.(this.Data)
    }
    OnSelected(t) {
        this.SetSelected(!0)
    }
    OnCanExecuteChange() {
        return !this.CanExecuteChangeCb || this.CanExecuteChangeCb(this.Data)
    }
    OnDeselected(t) {
        this.SetSelected(!1)
    }
    OnExtendToggleStateChanged(t) {
        1 === t ? this.ScrollViewDelegate?.SelectGridProxy(this.GridIndex, this.DisplayIndex, !1) : this
            .IsSelected && this.SetSelected(!0)
    }
}
exports.KurotatoEnemyDetailBookGridItem = KurotatoEnemyDetailBookGridItem;
//# sourceMappingURL=KurotatoEnemyDetailBookItem.js.map
