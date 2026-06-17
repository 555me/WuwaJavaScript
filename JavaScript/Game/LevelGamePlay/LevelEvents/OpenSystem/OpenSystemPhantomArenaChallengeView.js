"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OpenSystemPhantomArenaChallengeView = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    PhantomArenaController_1 = require("../../../Module/PhantomArena/PhantomArenaController"),
    UiManager_1 = require("../../../Ui/UiManager"),
    OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemPhantomArenaChallengeView extends OpenSystemBase_1.OpenSystemBase {
    GetViewName(e, a) {
        e = e.BoardId;
        if (e) {
            e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleChallengeConfig(e);
            if (e && !(0 < e.CardGroupId)) return "PhantomArenaMainView"
        }
    }
    async ExecuteOpenView(e, a) {
        var n, e = e.BoardId;
        return !!e && !!(n = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleChallengeConfig(
            e)) && (0 < n.CardGroupId ? (n.IsReChallenge && await PhantomArenaController_1
                .PhantomArenaController.ReChallengeRequestAsync(e), await ControllerHolder_1
                .ControllerHolder.PhantomArenaBattleController.RequestEnterPhantomArenaBattleAsync(e, 0, 0)
                ) : (e = {
                ChallengeId: e,
                OpenView: ModelManager_1.ModelManager.PhantomArenaModel.IsNewPhantomArenaActivity(n
                        .ActivityId) ? "PhantomArenaChallengeDetailTabViewNew" :
                    "PhantomArenaChallengeDetailTabView",
                ActivityId: n.ActivityId
            }, await UiManager_1.UiManager.OpenViewAsync("PhantomArenaMainView", e)), !0)
    }
}
exports.OpenSystemPhantomArenaChallengeView = OpenSystemPhantomArenaChallengeView;
//# sourceMappingURL=OpenSystemPhantomArenaChallengeView.js.map
