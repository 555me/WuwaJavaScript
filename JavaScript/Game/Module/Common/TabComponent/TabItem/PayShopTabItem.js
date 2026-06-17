"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PayShopTabItem = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiTabSequence_1 = require("../../../DynamicTab/UiTabViewBehavior/UiTabSequence");
LguiUtil_1 = require("../../../Util/LguiUtil");
CommonTabItem_1 = require("./CommonTabItem");
class PayShopTabItem extends CommonTabItem_1.CommonTabItem
{

    constructor()
    {

        super(...arguments);
        this.eBl = void 0;
        this.YDp = new Map;
        this.AFi = void 0
    }
    OnRegisterComponent()
    {

        super.OnRegisterComponent();
        this.ComponentRegisterInfos.push([5, UE.UIText], [6, UE.UIItem])
    }
    GetNameTextComponent()
    {

        return this.GetText(5)
    }
    async RefreshContentItem(e)
    {

        this.AFi && 0 < this.AFi && (i = this.YDp.get(this.AFi)) && i.SetUIActive(!1);
        this.AFi = e;
        var t;
        i = ModelManager_1.ModelManager.PayShopModel.GetPayShopInfoById(e);
        i && ((t = this.YDp.get(e)) ? t.SetUIActive(!0) : (t = i.TabContentPath) && (i = (await LguiUtil_1.LguiUtil.LoadPrefabByResourceIdAsync(t; this.GetItem(6))).GetComponentByClass(UE.UIItem.StaticClass()); this.YDp.set(e, i); i.SetUIActive(!0)))
    }
    RegisterViewModule(e)
    {

        e.AddUiTabViewBehavior(UiTabSequence_1.UiTabSequence).SetRootItem(e)
    }
    Refresh(e, t, i)
    {

        super.Refresh(e, t, i);
        this.GetTabToggle().RootUIComp.SetUIActive(!1);
        this.GetTabToggle().RootUIComp.SetUIActive(!0)
    }
    BindRedDot(e; t = 0)
    {

        super.BindRedDot(e, t);
        this.eBl = t
    }
    UnBindRedDot()
    {

        this.UnBindGivenUid(this.eBl)
    }
}
exports.PayShopTabItem = PayShopTabItem;
//# sourceMappingURL=PayShopTabItem.js.map
