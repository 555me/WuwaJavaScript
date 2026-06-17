"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configTetrisSettingByKey = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    TetrisSetting_1 = require("../Config/TetrisSetting"),
    DB = "db_tetris.db",
    FILE = "e.俄罗斯方块.xlsx",
    TABLE = "TetrisSetting",
    COMMAND = "select BinData from `TetrisSetting` where Key=?",
    KEY_PREFIX = "TetrisSettingByKey",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configTetrisSettingByKey.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configTetrisSettingByKey.GetConfig"),
    CONFIG_STAT_PREFIX = "configTetrisSettingByKey.GetConfig(";
exports.configTetrisSettingByKey = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (t, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${t})`),
            o = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (o) {
            if (i) {
                var e = KEY_PREFIX + `#${t})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (g) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), g
            }
            if (o = ConfigCommon_1.ConfigCommon.BindString(handleId, 1, t, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Key", t])) {
                e = void 0;
                if ([o, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Key", t]), o) {
                    const g = TetrisSetting_1.TetrisSetting.getRootAsTetrisSetting(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(e.buffer)));
                    return i && (o = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(o, g)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=TetrisSettingByKey.js.map
