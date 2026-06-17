"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DrinksMenuFlavorItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    TXT_FLAVOR_DRINKS = "{0}~{1}",
    TXT_FLAVOR_BATCHING = "+{0}";
class DrinksMenuFlavorItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.TasteItem1 = void 0, this.TasteItem2 = void 0, this.Id = 0, this
            .IsSelectOnCb = void 0, this.IsEnableCb = void 0, this.OnToggleStateChangeFunction = void 0, this
            .SXf = () => {
                this.GetExtendToggle(0)
                    .SetToggleState(0, !0), this.GetButton(5)
                    .RootUIComp.SetUIActive(!1)
            }, this.EXu = () => {
                2 === this.GetExtendToggle(0)
                    .GetToggleState() && ControllerHolder_1.ControllerHolder.ScrollingTipsController
                    .ShowTipsByTextId("Drinks_ConfirmBox_hit")
            }, this.Yai = i => {
                i = 1 === i;
                this.GetButton(5)
                    .RootUIComp.SetUIActive(i), this.OnToggleStateChangeFunction && this
                    .OnToggleStateChangeFunction(this.GetExtendToggle(0), this.GetButton(5), this.Id, i)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [5, this.SXf]
        ]
    }
    async OnBeforeStartAsync() {
        var i = [];
        this.TasteItem1 = new DrinksMenuFlavorTasteItem, i.push(this.TasteItem1.CreateThenShowByActorAsync(this
            .GetItem(4)
            .GetOwner())), this.TasteItem2 = new DrinksMenuFlavorTasteItem, i.push(this.TasteItem2
            .CreateThenShowByActorAsync(this.GetItem(6)
                .GetOwner())), await Promise.all(i)
    }
    OnStart() {
        this.GetExtendToggle(0)
            .OnStateChange.Add(this.Yai), this.GetExtendToggle(0)
            .OnPointDownCallBack.Bind(this.EXu)
    }
    OnSelected(i) {
        this.IsSelectOnCb && 0 !== this.Id && this.Oei(this.IsSelectOnCb(this.Id))
    }
    Refresh(i, t, e) {
        this.Id = i;
        var s = ModelManager_1.ModelManager.DrinksModel.GetCurStep(),
            r = this.GetExtendToggle(0);
        if (2 === s) {
            this.IsEnableCb && (this.IsEnableCb(i) ? this.IsSelectOnCb && this.Oei(this.IsSelectOnCb(i)) : r
                .SetToggleState(2)), r.bLockStateOnSelect = !1;
            var h, a, n = [],
                s = ConfigManager_1.ConfigManager.DrinksConfig.GetBatching(i);
            for ([h, a] of s.Flavor) {
                var o = {
                    Type: h,
                    Key: TXT_FLAVOR_BATCHING,
                    Value: [String(a)]
                };
                n.push(o)
            }
            this.TasteItem1.Refresh(0 < n.length ? n[0] : void 0), this.TasteItem2.Refresh(1 < n.length ? n[1] :
                    void 0), this.GetText(2)
                ?.ShowTextNew(s.Name), this.SetTextureByPath(s.Icon, this.GetTexture(1))
        } else {
            this.IsSelectOnCb && this.Oei(this.IsSelectOnCb(i)), r.SetSelfInteractive(!0), r
                .bLockStateOnSelect = !0;
            s = ConfigManager_1.ConfigManager.DrinksConfig.GetDrinkBase(i), r = (this.GetText(2)
                ?.ShowTextNew(s.DrinkName), this.SetTextureByPath(s.DrinkIcon, this.GetTexture(1)), this
                .MXf(i));
            this.TasteItem1.Refresh(0 < r.length ? r[0] : void 0), this.TasteItem2.Refresh(1 < r.length ? r[1] :
                void 0)
        }
    }
    MXf(i) {
        var t, e, s, i = ConfigManager_1.ConfigManager.DrinksConfig.GetDrinkBase(i),
            r = [];
        for ([t, [e, s]] of ModelManager_1.ModelManager.DrinksModel.GetDrinksFlavorRange(i.DrinkId)) {
            var h = {
                Type: t,
                Key: TXT_FLAVOR_DRINKS,
                Value: [String(e), String(s)]
            };
            r.push(h)
        }
        return r
    }
    Oei(i, t = !1) {
        this.GetExtendToggle(0)
            .SetToggleState(i ? 1 : 0, t);
        t = ModelManager_1.ModelManager.DrinksModel.GetCurStep();
        this.GetButton(5)
            .RootUIComp.SetUIActive(i && 2 === t)
    }
}
exports.DrinksMenuFlavorItem = DrinksMenuFlavorItem;
class DrinksMenuFlavorTasteItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    Refresh(i) {
        var t;
        i ? (this.RootItem?.SetUIActive(!0), t = ConfigManager_1.ConfigManager.DrinksConfig.GetFlavorType(i
                .Type), this.SetTextureByPath(t.Icon, this.GetTexture(0)), t = StringUtils_1.StringUtils
            .Format(i.Key, ...i.Value), this.GetText(1)
            ?.SetText(t)) : this.RootItem?.SetUIActive(!1)
    }
}
//# sourceMappingURL=DrinksMenuFlavorItem.js.map
