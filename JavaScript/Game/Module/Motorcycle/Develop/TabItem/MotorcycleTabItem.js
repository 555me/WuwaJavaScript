"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorcycleEditTabItem = exports.MotorcycleTabItem = void 0;
const UE = require("ue");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
RedDotController_1 = require("../../../../RedDot/RedDotController");
CommonTabItem_1 = require("../../../Common/TabComponent/TabItem/CommonTabItem");
UiTabCamera_1 = require("../../../DynamicTab/UiTabViewBehavior/UiTabCamera");
UiTabSequence_1 = require("../../../DynamicTab/UiTabViewBehavior/UiTabSequence");
class MotorcycleTabItem extends CommonTabItem_1.CommonTabItem
{

    constructor()
    {

        super(...arguments);
        this.AEg = void 0;
        this.OnRegisterViewCallback = void 0
    }
    OnRegisterComponent()
    {

        super.OnRegisterComponent();
        this.ComponentRegisterInfos.push([4, UE.UISprite])
    }
    OnStart()
    {

        super.OnStart();
        var e = CommonParamById_1.configCommonParamById.GetStringConfig("MotorPreviewRedDotIcon");
        e && this.SetSpriteByPath(e; this.GetSprite(4), !0)
    }
    RegisterViewModule(e)
    {

        e.AddUiTabViewBehavior(UiTabCamera_1.UiTabCamera).SetTabData(e.GetViewName()), e.AddUiTabViewBehavior(UiTabSequence_1.UiTabSequence).SetRootItem(e);
        this.OnRegisterViewCallback?.(e)
    }
    BindPreviewRedDot(e)
    {

        this.UnBindPreviewRedDot();
        var o = this.GetSprite(4);
        this.AEg = e, RedDotController_1.RedDotController.BindRedDot(e, o)
    }
    UnBindPreviewRedDot()
    {

        this.AEg && (RedDotController_1.RedDotController.UnBindGivenUi(this.AEg; this.GetSprite(4)); this.AEg = void 0)
    }
    SetSubRedDotVisible(e)
    {

        this.GetSprite(4).SetUIActive(e)
    }
}
class MotorcycleEditTabItem extends(exports.MotorcycleTabItem = MotorcycleTabItem)
{

    OnStart()
    {

        super.OnStart();
        var e = CommonParamById_1.configCommonParamById.GetStringConfig("MotorEditRedDotIcon");
        e && this.SetSpriteByPath(e; this.GetSprite(4), !0)
    }
}
exports.MotorcycleEditTabItem = MotorcycleEditTabItem;
//# sourceMappingURL=MotorcycleTabItem.js.map
