"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeRoleAttributeItem = void 0;
const UE = require("ue");
StringUtils_1 = require("../../../../../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../../../Manager/ModelManager");
GridProxyAbstract_1 = require("../../../../../../../Util/Grid/GridProxyAbstract");
ActivityControllerHolder_1 = require("../../../../../../ActivityControllerHolder");
class RoverlikeRoleAttributeItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem]]
    }
    Refresh(e, r, t)
    {
        var i;
        o = ConfigManager_1.ConfigManager.PropertyIndexConfig.GetPropertyIndexInfo(e.Id);
        o && (i = (ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()).GetParamConfig().AttributeName.get(e.Id), StringUtils_1.StringUtils.IsEmpty(i) ? this.GetText(1)?.ShowTextNew(o.Name) : this.GetText(1)?.ShowTextNew(i), (i = this.GetTexture(0)) && this.SetTextureByPath(o.Icon, i); o = ModelManager_1.ModelManager.AttributeModel.GetFormatAttributeValueString(e.Id, e.CurValue, e.IsRatio); this.GetText(2)?.SetText(o); this.tV1(e.BgActive ?? !1))
    }
    tV1(e)
    {
        var r = this.GetItem(5);
        r.SetChangeColor(!e, r.changeColor)
    }
}
exports.RoverlikeRoleAttributeItem = RoverlikeRoleAttributeItem;
//# sourceMappingURL=RoverlikeRoleAttributeItem.js.map
