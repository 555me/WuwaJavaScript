"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopProjectPhantomSuitItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    VisionFetterSuitItem_1 = require("../../../Phantom/Vision/View/VisionFetterSuitItem"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RoleDevelopUtil_1 = require("../RoleDevelopUtil"),
    RoleDevelopProjectPhantomVisionSuitItem_1 = require("./RoleDevelopProjectPhantomVisionSuitItem");
class RoleDevelopProjectPhantomSuitItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.DGp = void 0, this.xGp = void 0, this.xMm = () => new RoleDevelopProjectPhantomVisionSuitItem_1.RoleDevelopProjectPhantomVisionSuitItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIVerticalLayout]
        ]
    }
    async OnBeforeStartAsync() {
        this.DGp = new VisionFetterSuitItem_1.VisionFetterSuitItem(this.GetItem(0)), await this.DGp.Init(), this.xGp = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(3), this.xMm)
    }
    Refresh(e, t, i) {
        var o = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(e.FetterGroupId),
            r = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), o.FetterGroupName), 0 < e.VisionFetterRecommendInfo.GetUsage() ? (this.GetText(2).SetUIActive(!0), this.GetText(2).SetText(e.VisionFetterRecommendInfo.GetUsageText())) : this.GetText(2).SetUIActive(!1), !!o.FetterElementPath),
            s = (this.DGp.SetUiActive(r), r && this.DGp.Update(o), []),
            r = RoleDevelopUtil_1.RoleDevelopUtil.CreateFetterGroupVisionSuitItem(e.FetterGroupId, e.DevelopRoleId),
            o = (r && s.push(r), ConfigManager_1.ConfigManager.RoleDevConfig.GetPhantomJumpGroupConfig(e.FetterGroupId));
        if (o)
            for (const l of o.PhantomJumpId) {
                var n = RoleDevelopUtil_1.RoleDevelopUtil.CreateDungeonVisionSuitItem(l);
                n && s.push(n)
            }
        this.xGp.RefreshByData(s);
        o = void 0 !== r ? 18 : 19;
        ControllerHolder_1.ControllerHolder.RoleController.LogRoleDevelopClick(e.DevelopRoleId, 3, o)
    }
    GetKey(e, t) {
        return e.FetterGroupId
    }
}
exports.RoleDevelopProjectPhantomSuitItem = RoleDevelopProjectPhantomSuitItem;
//# sourceMappingURL=RoleDevelopProjectPhantomSuitItem.js.map