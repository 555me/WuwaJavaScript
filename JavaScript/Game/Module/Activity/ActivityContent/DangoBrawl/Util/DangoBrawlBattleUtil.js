"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBattleUtil = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
DamageUiManager_1 = require("../../../../DamageUi/DamageUiManager");
class DangoBrawlBattleUtil
{
    static ShowUiDamageText(a, e, g, o, i, t, r)
    {
        var U = DamageUiManager_1.DamageUiManager.UeDamageUiManager;
        U ? e ? !0 !== DamageUiManager_1.DamageUiManager.GetDamageViewData(a)?.DamageTextConfig?.UseForOptimization ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[Util.ShowUiDamageText] 飘字配置未注册进UE，跳过", ["uiDamageConfigId", a]) : (e = DamageUiManager_1.DamageUiManager.ConvertUiItemToLguiPosition(e), r && (e.X += r.X, e.Y += r.Y), U.AddDamageInfo(new UE.DamageInfo(Math.abs(o), a, void 0, g, i, t, "", 0, !0, e))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[Util.ShowUiDamageText] targetUiItem 为空，跳过") : Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[Util.ShowUiDamageText] UeDamageUiManager 为空，跳过")
    }
}
exports.DangoBrawlBattleUtil = DangoBrawlBattleUtil;
//# sourceMappingURL=DangoBrawlBattleUtil.js.map
