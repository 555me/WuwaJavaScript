"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CommonTouchUiEditConfig = void 0;
const CommonTouchUiEditByEditGroup_1 = require("../../../../Core/Define/ConfigQuery/CommonTouchUiEditByEditGroup");
CommonTouchUiEditById_1 = require("../../../../Core/Define/ConfigQuery/CommonTouchUiEditById");
CommonTouchUiEditByPanelResId_1 = require("../../../../Core/Define/ConfigQuery/CommonTouchUiEditByPanelResId");
CommonTouchUiEditGroupById_1 = require("../../../../Core/Define/ConfigQuery/CommonTouchUiEditGroupById");
ConfigBase_1 = require("../../../../Core/Framework/ConfigBase");
class CommonTouchUiEditConfig extends ConfigBase_1.ConfigBase
{

    GetConfigListByEditGroup(o)
    {

        return CommonTouchUiEditByEditGroup_1.configCommonTouchUiEditByEditGroup.GetConfigList(o)
    }
    GetConfigById(o)
    {

        return CommonTouchUiEditById_1.configCommonTouchUiEditById.GetConfig(o)
    }
    GetConfigListByPanelResId(o)
    {

        return CommonTouchUiEditByPanelResId_1.configCommonTouchUiEditByPanelResId.GetConfigList(o)
    }
    GetGroupConfigById(o)
    {

        return CommonTouchUiEditGroupById_1.configCommonTouchUiEditGroupById.GetConfig(o)
    }
}
exports.CommonTouchUiEditConfig = CommonTouchUiEditConfig;
//# sourceMappingURL=CommonTouchUiEditConfig.js.map
