"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryItemTipsAttrChange = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    HonamiStoryAttrItem_1 = require("./HonamiStoryAttrItem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    LguiUtil_1 = require("../../../../Util/LguiUtil");
class HonamiStoryItemTipsAttrChange extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.R0m = void 0, this.w0m = new Map, this.OWe = () => new HonamiStoryAttrItem_1
            .HonamiStoryAttrItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIVerticalLayout],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    OnStart() {
        this.R0m = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(0), this.OWe, this.GetItem(1)
            .GetOwner())
    }
    CombineDataList(e, t) {
        var i, a, r, e = e.GetMainPropList(),
            t = t.GetMainPropList();
        this.w0m.clear();
        const n = [];
        let o = void 0;
        for (const s of e)(o = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryProp(s)) && (i = {
            Name: ConfigManager_1.ConfigManager.PropertyIndexConfig.GetPropertyIndexName(o.PropId),
            IconPath: ConfigManager_1.ConfigManager.PropertyIndexConfig.GetPropertyIndexIcon(o.PropId),
            OldValue: o.StandardProperty,
            NewValue: 0,
            IsPercent: o.ShowPercent
        }, this.w0m.set(o.PropId, i));
        for (const u of t)(o = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryProp(u)) && (a = o
            .StandardProperty, void 0 !== (r = this.w0m.get(o.PropId)) ? r.NewValue = a : (r = {
                Name: ConfigManager_1.ConfigManager.PropertyIndexConfig.GetPropertyIndexName(o.PropId),
                IconPath: ConfigManager_1.ConfigManager.PropertyIndexConfig.GetPropertyIndexIcon(o
                    .PropId),
                OldValue: 0,
                NewValue: a,
                IsPercent: o.ShowPercent
            }, this.w0m.set(u, r)));
        return this.w0m.forEach((e, t) => {
            n.push(e)
        }), n
    }
    Refresh(e, t, i) {
        e = this.CombineDataList(e, t);
        this.R0m.RefreshByData(e, () => {
            i && i()
        })
    }
    AddHotKey(e) {
        e.SetUIActive(!0), e.SetUIParent(this.GetItem(2))
    }
    SetAutoLocation(e) {
        var t = LguiUtil_1.LguiUtil.GetAdaptiveTipsPosition(e, this.RootItem),
            i = this.GetItem(4)
            .Width;
        t.X = t.X + i, t.Z = t.Z + e.Height / 2, this.RootItem.SetUIWorldLocation(t.ToUeVectorOld())
    }
}
exports.HonamiStoryItemTipsAttrChange = HonamiStoryItemTipsAttrChange;
//# sourceMappingURL=HonamiStoryItemTipsAttrChange.js.map
