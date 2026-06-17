"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevPhantomSuitItem = void 0;
const UE = require("ue"),
    VisionFetterSuitItem_1 = require("../../../Phantom/Vision/View/VisionFetterSuitItem"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RoleDevPhantomDungeonData_1 = require("./Data/RoleDevPhantomDungeonData"),
    RoleDevPhantomFetterGroupData_1 = require("./Data/RoleDevPhantomFetterGroupData"),
    RoleDevPhantomVisionSuitItem_1 = require("./RoleDevPhantomVisionSuitItem");
class RoleDevPhantomSuitItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.UMm = void 0, this.Hsd = void 0, this.ko_ = 0, this.xMm = () =>
            new RoleDevPhantomVisionSuitItem_1.RoleDevPhantomVisionSuitItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UILayoutBase]
        ]
    }
    async OnBeforeStartAsync() {
        await this.$sd()
    }
    async $sd() {
        this.Hsd = new VisionFetterSuitItem_1.VisionFetterSuitItem(this.GetItem(0)), this.UMm =
            new GenericLayout_1.GenericLayout(this.GetLayoutBase(3), this.xMm), await Promise.all([this.Hsd
                .Init()
            ])
    }
    Refresh(t) {
        this.ko_ = t.RoleId, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.SuitName), 0 < t.UseRate ? (
                this.GetText(2)
                .SetUIActive(!0), this.GetText(2)
                .SetText(t.UseRateText)) : this.GetText(2)
            .SetUIActive(!1), this.Wsd(t), this.Qsd(t)
    }
    Wsd(t) {
        var e = this.GetItem(0);
        e && this.Hsd && (e.SetUIActive(t.HasElementIcon), t.HasElementIcon) && t.FetterGroupConfig && (this.Hsd
            .Update(t.FetterGroupConfig), this.Hsd.SetUiActive(!0))
    }
    Qsd(t) {
        var e = [],
            i = new RoleDevPhantomFetterGroupData_1.RoleDevPhantomFetterGroupData;
        i.InitByFetterGroup(t.SuitId, this.ko_), e.push(i);
        for (const r of t.DungeonIdList) {
            var o = new RoleDevPhantomDungeonData_1.RoleDevPhantomDungeonData;
            o.InitByDungeon(r), e.push(o)
        }
        this.UMm?.RefreshByData(e)
    }
    GetKey(t, e) {
        return t.SuitId
    }
}
exports.RoleDevPhantomSuitItem = RoleDevPhantomSuitItem;
//# sourceMappingURL=RoleDevPhantomSuitItem.js.map
