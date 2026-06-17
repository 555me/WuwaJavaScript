"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
ModelManager_1 = require("../Manager/ModelManager");
class TsAnimNotifySendGamePlayEventToRole extends TsAnimNotifyBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.事件Tag = void 0
    }
    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(e, t)
    {

        var o = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity;
        return !!o && !!(o = o.GetComponent(19))?.Valid && (o.SendGameplayEventToActor(this.事件Tag), !0)
    }
    GetNotifyName()
    {

        return "发送动画通知广播给主控角色"
    }
}
exports.default = TsAnimNotifySendGamePlayEventToRole;
//# sourceMappingURL=TsAnimNotifySendGamePlayEventToRole.js.map
