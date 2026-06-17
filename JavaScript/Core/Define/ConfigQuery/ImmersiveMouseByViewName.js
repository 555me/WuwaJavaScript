"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configImmersiveMouseByViewName = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    ImmersiveMouse_1 = require("../Config/ImmersiveMouse"),
    DB = "db_input_settings.db",
    FILE = "s.输入配置.xlsx",
    TABLE = "ImmersiveMouse",
    COMMAND = "select BinData from `ImmersiveMouse` where ViewName=?",
    KEY_PREFIX = "ImmersiveMouseByViewName",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configImmersiveMouseByViewName.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configImmersiveMouseByViewName.GetConfig"),
    CONFIG_STAT_PREFIX = "configImmersiveMouseByViewName.GetConfig(";
exports.configImmersiveMouseByViewName = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (e, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${e})`),
            n = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (o) {
                var t = KEY_PREFIX + `#${e})`;
                const m = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (m) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), m
            }
            if (n = ConfigCommon_1.ConfigCommon.BindString(handleId, 1, e, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["ViewName", e])) {
                t = void 0;
                if ([n, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ViewName", e]),
                    n) {
                    const m = ImmersiveMouse_1.ImmersiveMouse.getRootAsImmersiveMouse(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(t.buffer)));
                    return o && (n = KEY_PREFIX + `#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, m)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), m
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=ImmersiveMouseByViewName.js.map
