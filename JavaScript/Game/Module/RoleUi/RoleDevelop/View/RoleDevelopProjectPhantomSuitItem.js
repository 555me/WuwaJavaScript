"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleDevelopProjectPhantomSuitItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
VisionFetterSuitItem_1 = require("../../../Phantom/Vision/View/VisionFetterSuitItem");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
RoleDevelopUtil_1 = require("../RoleDevelopUtil");
RoleDevelopProjectPhantomVisionSuitItem_1 = require("./RoleDevelopProjectPhantomVisionSuitItem");
class RoleDevelopProjectPhantomSuitItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.UVp = void 0;
        this.AVp = void 0;
        this.y6v = () =>
        {
            var e = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.Pe.DevelopRoleId);
            ControllerHolder_1.ControllerHolder.PhantomBattleController.OpenPhantomBattleFetterView(this.Pe.FetterGroupId; this.Pe.DevelopRoleId, e; this.Pe.VisionFetterRecommendInfo.BuildFetterList())
        };
        this.xMm = () => new RoleDevelopProjectPhantomVisionSuitItem_1.RoleDevelopProjectPhantomVisionSuitItem
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIText], [2, UE.UIText], [3, UE.UIVerticalLayout], [4, UE.UIButtonComponent]];
        this.BtnBindInfo = [[4;
this.y6v]]
    }
    async OnBeforeStartAsync()
    {
        this.GetText(2).SetUIActive(!1);
        this.UVp = new VisionFetterSuitItem_1.VisionFetterSuitItem(this.GetItem(0)), await this.UVp.Init();
        this.AVp = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(3); this.xMm)
    }
    Refresh(e, t, i)
    {
        this.Pe = e;
        var o = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(e.FetterGroupId);
        r = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), o.FetterGroupName), !!o.FetterElementPath);
        s = (this.UVp.SetUiActive(r), r && this.UVp.Update(o), []);
        o = (void 0 !== e.FirstVisionMonsterId && ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemByMonsterId(e.FirstVisionMonsterId)[0].FetterGroup.includes(e.FetterGroupId) && (r = RoleDevelopUtil_1.RoleDevelopUtil.CreateFetterGroupVisionSuitItem(e.FetterGroupId, e.DevelopRoleId, e.FirstVisionMonsterId), s.push(r)), ConfigManager_1.ConfigManager.RoleDevConfig.GetPhantomJumpGroupConfig(e.FetterGroupId));
        if (o)
            for (const a of o.PhantomJumpId)
            {
                var n = RoleDevelopUtil_1.RoleDevelopUtil.CreateDungeonVisionSuitItem(a, e.DevelopRoleId);
                n && s.push(n)
            }
        this.AVp.RefreshByData(s);
        this.GetButton(4).RootUIComp.SetUIActive(e.IsNeedFetterButton ?? !1)
    }
    GetKey(e, t)
    {
        return e.FetterGroupId
    }
}
exports.RoleDevelopProjectPhantomSuitItem = RoleDevelopProjectPhantomSuitItem;
//# sourceMappingURL=RoleDevelopProjectPhantomSuitItem.js.map
