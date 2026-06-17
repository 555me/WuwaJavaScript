"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configWeatherSwitchById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    WeatherSwitch_1 = require("../Config/WeatherSwitch"),
    DB = "db_weather.db",
    FILE = "t.天气系统.xlsx",
    TABLE = "WeatherSwitch",
    COMMAND = "select BinData from `WeatherSwitch` where Id=?",
    KEY_PREFIX = "WeatherSwitchById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configWeatherSwitchById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configWeatherSwitchById.GetConfig"),
    CONFIG_STAT_PREFIX = "configWeatherSwitchById.GetConfig(";
exports.configWeatherSwitchById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (t, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${t})`),
            n = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (o) {
                var i = KEY_PREFIX + `#${t})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (a) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", t])) {
                i = void 0;
                if ([n, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", t]), n) {
                    const a = WeatherSwitch_1.WeatherSwitch.getRootAsWeatherSwitch(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(i.buffer)));
                    return o && (n = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, a)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=WeatherSwitchById.js.map
