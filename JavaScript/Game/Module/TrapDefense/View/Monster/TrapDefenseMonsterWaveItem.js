"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseMonsterWaveItem = void 0;
const UE = require("ue"),
    CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    TrapDefenseMonsterEndlessWaveItem_1 = require("./TrapDefenseMonsterEndlessWaveItem"),
    TrapDefenseMonsterItem_1 = require("./TrapDefenseMonsterItem");
class TrapDefenseMonsterWaveItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.ItemData = void 0, this.ClickCallBack = void 0, this.OnSelectMonsterCallBack =
            void 0, this.LayoutMonster = void 0, this.EndlessItem = void 0, this.LastSelectMonsterIndex =
            CommonDefine_1.INVALID_VALUE, this.IsFireForBuffClick = !1, this.CreateItemMonster = () => {
                var t = new TrapDefenseMonsterItem_1.TrapDefenseMonsterItem(!0);
                return t.OnSelectMonsterItemCallback = this.jjc, t.OnShowNumCallback = this
                    .GetMonsterInTheWaveShowNum, t
            }, this.jjc = t => {
                this.IsFireForBuffClick = !0, this.ScrollViewDelegate?.SelectGridProxy(this.GridIndex, this
                        .DisplayIndex, !1), this.OnSelectMonsterCallBack?.(t, this.ItemData), this
                    .IsFireForBuffClick = !1
            }, this.GetMonsterInTheWaveShowNum = t => {
                t = this.ItemData.GetMonsterNum(t);
                return 1 < t ? ConfigManager_1.ConfigManager.TextConfig.GetMultiText("XValueShow", t) || t
                    .toString() : ""
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIArtText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UILayoutBase],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UILayoutBase]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync();
        var t = this.GetLayoutBase(7),
            e = this.GetItem(8)
            ?.GetOwner(),
            t = (this.LayoutMonster = new GenericLayout_1.GenericLayout(t, this.CreateItemMonster, e), this
                .GetItem(9));
        this.EndlessItem = new TrapDefenseMonsterEndlessWaveItem_1.TrapDefenseMonsterEndlessWaveItem, await this
            .EndlessItem.Init(t)
    }
    async RefreshAsync(t) {
        var e = (this.ItemData = t)
            .IsInTheCurrentWave(),
            s = t.IsFinish(),
            i = this.GetArtText(2),
            r = this.GetText(3),
            i = (i?.SetText(t.GetWaveFormat()), i?.SetChangeColor(e, i.changeColor), r?.SetChangeColor(e, r
                    .changeColor), this.GetItem(10)
                ?.SetAlpha(s ? .5 : 1), this.GetItem(4)
                ?.SetUIActive(s), this.GetItem(0)
                ?.SetUIActive(!e), this.GetItem(1)
                ?.SetUIActive(e), t.GetEnhanceTipsInfoKey());
        this.GetItem(5)
            ?.SetUIActive(!!i), i && this.GetText(6)
            ?.ShowTextNew(i), this.EndlessItem.SetActive(t.IsEndlessStart), t.IsEndlessStart && this.EndlessItem
            .UpdateDescKey(t.EndlessWaveDesc ?? t.Wave.toString()), this.LastSelectMonsterIndex = this
            .LayoutMonster.GetSelectedGridIndex(), await this.LayoutMonster.RefreshByDataAsync(t
                .GetMonsterDataList(), !0)
    }
    OnSelected() {
        this.IsFireForBuffClick || this.LayoutMonster.SelectGridProxy(Math.max(this.LastSelectMonsterIndex, 0))
    }
    OnDeselected() {
        this.LayoutMonster.DeselectCurrentGridProxy()
    }
    GetUsingItem(t) {
        return this.GetItem(10)
            ?.GetOwner()
    }
    Update(t, e) {
        var s, i, r, h;
        this.ItemData === t ? this.UpdateSelectState() : (s = (this.ItemData = t)
            .IsInTheCurrentWave(), i = t.IsFinish(), r = this.GetArtText(2), h = this.GetText(3), r
            ?.SetText(t.GetWaveFormat()), r?.SetChangeColor(s, r.changeColor), h?.SetChangeColor(s, h
                .changeColor), this.GetItem(10)
            ?.SetAlpha(i ? .5 : 1), this.GetItem(4)
            ?.SetUIActive(i), this.GetItem(0)
            ?.SetUIActive(!s), this.GetItem(1)
            ?.SetUIActive(s), r = t.GetEnhanceTipsInfoKey(), this.GetItem(5)
            ?.SetUIActive(!!r), r && this.GetText(6)
            ?.ShowTextNew(r), this.EndlessItem.SetActive(t.IsEndlessStart), t.IsEndlessStart && this
            .EndlessItem.UpdateDescKey(t.EndlessWaveDesc ?? t.Wave.toString()), h = t.GetMonsterDataList(),
            this.LayoutMonster.RefreshByData(h, this.UpdateSelectState.bind(this), !0))
    }
    UpdateSelectState() {
        this.LayoutMonster?.GetLayoutItemList()
            .forEach(t => {
                t.CheckWaveUpdate(this.ItemData)
            })
    }
    async Init(t) {
        await super.CreateByActorAsync(t.GetOwner())
    }
    ClearItem() {}
}
exports.TrapDefenseMonsterWaveItem = TrapDefenseMonsterWaveItem;
//# sourceMappingURL=TrapDefenseMonsterWaveItem.js.map
