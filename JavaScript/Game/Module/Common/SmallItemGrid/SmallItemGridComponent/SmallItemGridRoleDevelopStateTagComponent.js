"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SmallItemGridRoleDevelopStateTagComponent = void 0;
const UE = require("ue");
RoleDevelopDefine_1 = require("../../../RoleUi/RoleDevelop/RoleDevelopDefine");
SmallItemGridComponent_1 = require("./SmallItemGridComponent");
class SmallItemGridRoleDevelopStateTagComponent extends SmallItemGridComponent_1.SmallItemGridComponent
{

    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UITexture]]
    }
    GetResourceId()
    {

        return RoleDevelopDefine_1.ROLE_DEVELOP_ITEM_STATE_TAG_PREFAB
    }
    GetLayoutLevel()
    {

        return 0
    }
    OnRefresh(e)
    {

        let o = void 0;
        switch (e)
        {

            case 1:
                o = "/Game/Aki/UI/UIResources/Common/Image/Com/T_RoleDevelopTag2.T_RoleDevelopTag2";
                break;
            case 2:
                o = "/Game/Aki/UI/UIResources/Common/Image/Com/T_RoleDevelopTag4.T_RoleDevelopTag4";
                break;
            case 3:
                o = "/Game/Aki/UI/UIResources/Common/Image/Com/T_RoleDevelopTag1.T_RoleDevelopTag1";
                break;
            default:
                return void this.SetActive(!1)
        }
        this.SetTextureByPath(o; this.GetTexture(0));
        this.SetActive(!0)
    }
}
exports.SmallItemGridRoleDevelopStateTagComponent = SmallItemGridRoleDevelopStateTagComponent;
//# sourceMappingURL=SmallItemGridRoleDevelopStateTagComponent.js.map
