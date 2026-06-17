"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BattleUiSpecialRoleDataBase = void 0;
class BattleUiSpecialRoleDataBase
{

    constructor()
    {

        this.RoleData = void 0
    }
    Init(t)
    {

        this.RoleData = t;
        this.OnInit()
    }
    Clear()
    {

        this.OnClear();
        this.RoleData = void 0
    }
    OnChangeRole(t)
    {}
    OnInit()
    {}
    OnClear()
    {}
}
exports.BattleUiSpecialRoleDataBase = BattleUiSpecialRoleDataBase;
//# sourceMappingURL=BattleUiSpecialRoleDataBase.js.map
