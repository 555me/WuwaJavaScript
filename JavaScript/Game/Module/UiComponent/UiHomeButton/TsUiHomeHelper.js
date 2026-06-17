"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TsUiHomeHelper = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
HomeBtnStyleById_1 = require("../../../../Core/Define/ConfigQuery/HomeBtnStyleById");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
HomeBtnItem_1 = require("./HomeBtnItem");
class TsUiHomeHelper extends UE.LGUIBehaviour
{

    constructor()
    {

        super(...arguments);
        this.HasCreate = !1;
        this.HomeBtnItem = void 0;
        this.OnBtnClick = () =>
        {

            ControllerHolder_1.ControllerHolder.HomeBtnController.ExecuteBtnClick()
        }
    }
    Constructor()
    {

        this.HasCreate = !1;
        this.HomeBtnItem = void 0;
        this.OnBtnClick = () =>
        {

            ControllerHolder_1.ControllerHolder.HomeBtnController.ExecuteBtnClick()
        }
    }
    CreateHomeBtn(e)
    {

        this.HasCreate ? Log_1.Log.CheckError() && Log_1.Log.Error("HomeBtn", 87, "Home键被重复创建") : this.CreateHomeBtnAsync(e)
    }
    async CreateHomeBtnAsync(e)
    {

        var t;
        this.HomeBtnItem || (this.HomeBtnItem = new HomeBtnItem_1.HomeBtnItem, void 0 !== (t = HomeBtnStyleById_1.configHomeBtnStyleById.GetConfig(e)) && (this.HomeBtnItem.SetFunction(this.OnBtnClick); this.HomeBtnItem.SetHomeBtnStyle(e), await this.HomeBtnItem.CreateThenShowByResourceIdAsync(t.ResourceId; this.RootUIComp); this.HasCreate = !0))
    }
}
exports.TsUiHomeHelper = TsUiHomeHelper;
exports.default = TsUiHomeHelper;
//# sourceMappingURL=TsUiHomeHelper.js.map
