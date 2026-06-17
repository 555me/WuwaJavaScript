"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SelectGroup = exports.SelectItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout");
class SelectItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.CallbackClickItem = void 0, this.CallbackGetState = void 0,
            this.Kwi = t => {
                this.CallbackClickItem?.(t, this.Pe.Value)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UISprite],
            [4, UE.UIText]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .OnStateChange.Add(this.Kwi)
    }
    OnDestroy() {
        this.GetExtendToggle(0)
            .OnStateChange.Clear()
    }
    Refresh(t, e, i) {
        this.Pe = t, this.P5e(), this.Kbe(), this.RefreshToggleState()
    }
    P5e() {
        var t = this.Pe.Name;
        this.GetText(4)
            .SetText(t)
    }
    Kbe() {
        var t, e, i = this.Pe.IconPath,
            s = this.GetItem(1);
        StringUtils_1.StringUtils.IsBlank(i) ? s.SetUIActive(!1) : (s.SetUIActive(!0), s = i.includes("Atlas"),
            (t = this.GetTexture(2))
            .SetUIActive(!s), (e = this.GetSprite(3))
            .SetUIActive(s), s ? (this.SetSpriteByPath(i, e, !1), e.SetChangeColor(this.Pe.NeedChangeColor,
                e.changeColor)) : (this.SetTextureByPath(i, t), t.SetChangeColor(this.Pe.NeedChangeColor, t
                .changeColor)))
    }
    RefreshToggleState() {
        var t;
        this.CallbackGetState && (t = this.CallbackGetState(this.Pe.Value) ? 1 : 0, this.GetExtendToggle(0)
            .SetToggleState(t, !1))
    }
    GetKey(t, e) {
        return this.Pe.Value
    }
}
exports.SelectItem = SelectItem;
class SelectGroup extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.eGe = void 0, this.zqu = new Map, this.qGe = [], this.Jqu =
            () => {
                var t = new SelectItem;
                return t.CallbackClickItem = this.Kwi, t.CallbackGetState = this.GetSelectState, t
            }, this.GetSelectState = t => this.zqu.has(t), this.Zqu = t => {
                if (1 === t)
                    for (const i of this.eGe.GetLayoutItemMap()
                            .keys()) {
                        var e = i;
                        this.zqu.set(e, e)
                    } else 0 === t && this.ResetSelect();
                this.RefreshGroupItem()
            }, this.Kwi = (t, e) => {
                1 === t ? this.zqu.set(e, e) : this.zqu.delete(e), this.RefreshToggleAll()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIExtendToggle],
            [3, UE.UILayoutBase],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.Zqu]
        ]
    }
    OnStart() {
        this.eGe = new GenericLayout_1.GenericLayout(this.GetLayoutBase(3), this.Jqu, this.GetItem(4)
            .GetOwner())
    }
    Refresh(t, e, i) {
        this.Pe = t, this.yLr();
        var s = this.Pe.FilterRuleId,
            s = ConfigManager_1.ConfigManager.FilterConfig.GetFilterRuleConfig(s),
            s = (this.GetText(0)
                .ShowTextNew(s.Title), ConfigManager_1.ConfigManager.FilterConfig.GetFilterConfig(t.FilterId));
        this.GetItem(1)
            .SetUIActive(s.IsSupportSelectAll), this.RefreshToggleAll(), this.eGe.RefreshByData(this.qGe)
    }
    yLr() {
        var t = [],
            e = this.Pe,
            i = ConfigManager_1.ConfigManager.FilterConfig.GetFilterConfig(e.FilterId),
            s = ConfigManager_1.ConfigManager.FilterConfig.GetFilterRuleConfig(e.FilterRuleId),
            r = s.IdList,
            h = s.FilterType,
            a = ModelManager_1.ModelManager.FilterModel.GetFilterDataFuncByFilterType(h);
        for (const n of r) {
            var o = a([n])[0],
                o = {
                    FilterId: e.FilterId,
                    FilterRuleId: e.FilterRuleId,
                    Value: n,
                    Name: o.Content,
                    IconPath: o.GetIconPath(),
                    IsShowIcon: i.IsShowIcon,
                    NeedChangeColor: s.NeedChangeColor
                };
            e.ValueList.includes(n) && this.zqu.set(n, n), t.push(o)
        }
        this.qGe = t
    }
    RefreshToggleAll() {
        var t = this.Pe.FilterId;
        ConfigManager_1.ConfigManager.FilterConfig.GetFilterConfig(t)
            .IsSupportSelectAll && (t = this.zqu.size === this.qGe.length ? 1 : 0, this.GetExtendToggle(2)
                .SetToggleState(t, !1))
    }
    RefreshGroupItem() {
        var t;
        for ([, t] of this.eGe.GetLayoutItemMap()) t.RefreshToggleState()
    }
    ResetSelect() {
        var t;
        this.zqu.clear();
        for ([, t] of this.eGe.GetLayoutItemMap()) t.RefreshToggleState();
        this.RefreshToggleAll()
    }
    GetSelectValueList() {
        return Array.from(this.zqu.values())
    }
    GetKey(t, e) {
        return this.Pe.FilterRuleId
    }
    GetRuleId() {
        return this.Pe.FilterRuleId
    }
}
exports.SelectGroup = SelectGroup;
//# sourceMappingURL=PhantomManageConfigSelectGroup.js.map
