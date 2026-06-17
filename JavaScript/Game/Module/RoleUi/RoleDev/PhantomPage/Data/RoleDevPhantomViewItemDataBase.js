"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleDevPhantomViewItemDataBase = void 0;
class RoleDevPhantomViewItemDataBase
{

    constructor()
    {

        this.RoleIdInternal = 0;
        this.RoleTypeInternal = 0;
        this.RoleDevViewModelInternal = void 0
    }
    InitByRoleId(t, e, s)
    {

        this.RoleIdInternal = t;
        this.RoleTypeInternal = e;
        this.RoleDevViewModelInternal = s;
        this.InitByRoleType(t)
    }
    get RoleId()
    {

        return this.RoleIdInternal
    }
    get RoleType()
    {

        return this.RoleTypeInternal
    }
    get SuitDataList()
    {

        return this.GetSuitDataList()
    }
    get IsRoleObtained()
    {

        return 0 === this.RoleType
    }
    get IsForecast()
    {

        return 2 === this.RoleType
    }
    get IsNotObtained()
    {

        return 1 === this.RoleType
    }
    get RoleDevViewModel()
    {

        return this.RoleDevViewModelInternal
    }
}
exports.RoleDevPhantomViewItemDataBase = RoleDevPhantomViewItemDataBase;
//# sourceMappingURL=RoleDevPhantomViewItemDataBase.js.map
