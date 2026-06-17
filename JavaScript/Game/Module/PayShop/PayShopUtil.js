"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PayShopUtil = void 0;
const ItemMotorPreviewByItemId_1 = require("../../../Core/Define/ConfigQuery/ItemMotorPreviewByItemId");
MotorcycleDiyController_1 = require("../Motorcycle/DIY/MotorcycleDiyController");
RoleController_1 = require("../RoleUi/RoleController");
class PayShopUtil
{

    static OpenItemPreview(e, o)
    {

        switch (e)
        {

            case 28:
                RoleController_1.RoleController.OpenOrnamentPreviewView(o);
                break;
            case 26:
                var r = ItemMotorPreviewByItemId_1.configItemMotorPreviewByItemId.GetConfig(o);
                r && MotorcycleDiyController_1.MotorcycleDiyController.OpenMotorGeneralPreviewView(r.PreviewId)
        }
    }
}
exports.PayShopUtil = PayShopUtil;
//# sourceMappingURL=PayShopUtil.js.map
