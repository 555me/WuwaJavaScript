"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configTetrisStyleConfigByName = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    TetrisStyleConfig_1 = require("../Config/TetrisStyleConfig"),
    DB = "db_tetrisstyleconfig.db",
    FILE = "k.可视化编辑/c.Csv/e.俄罗斯方块样式表/*.csv*",
    TABLE = "TetrisStyleConfig",
    COMMAND = "select BinData from `TetrisStyleConfig` where Name=?",
    KEY_PREFIX = "TetrisStyleConfigByName",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configTetrisStyleConfigByName.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configTetrisStyleConfigByName.GetConfig"),
    CONFIG_STAT_PREFIX = "configTetrisStyleConfigByName.GetConfig(";
exports.configTetrisStyleConfigByName = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            n = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (t) {
                var e = KEY_PREFIX + `#${o})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (C) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (n = ConfigCommon_1.ConfigCommon.BindString(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Name", o])) {
                e = void 0;
                if ([n, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Name", o]), n) {
                    const C = TetrisStyleConfig_1.TetrisStyleConfig.getRootAsTetrisStyleConfig(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(e.buffer)));
                    return t && (n = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, C)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=TetrisStyleConfigByName.js.map
